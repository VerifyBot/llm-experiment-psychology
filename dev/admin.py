import firebase_admin
from firebase_admin import credentials
from firebase_admin import firestore
import csv
import json
import os
import datetime
import re

# Initialize Firebase App
if not firebase_admin._apps:
    try:
        cred = credentials.Certificate('service_account.json')
        firebase_admin.initialize_app(cred)
    except Exception as e:
        print(f"Error initializing Firebase: {e}")
        print("Ensure 'service_account.json' is in the current directory.")
        exit(1)

db = firestore.client()

# --- Scale Definitions --- #
SCALES = {
    'ai_anxiety_scale': ["Strongly Disagree", "Disagree", "Slightly Disagree", "Neutral", "Slightly Agree", "Agree", "Strongly Agree"],
    'anticipatory_anxiety': ["Not True", "Slightly True", "Mostly True", "Totally True"],
    'existential_threat': ["Strongly Disagree", "Disagree", "Not Sure", "Agree", "Strongly Agree"],
    'ai_fomo_dependence': ["Completely False for Me", "Mostly False for Me", "Neutral", "Mostly True for Me", "Describes Me Perfectly"],
    'problematic_chatgpt_use': ["Strongly Disagree", "Disagree", "Agree", "Strongly Agree"],
    'qaium': ["Completely False", "Mostly False", "Neutral", "Mostly True", "Completely True"],
    'ai_expectancy_value': ["Completely False", "Mostly False", "Neutral", "Mostly True", "Completely True"], # Alias for old data
    
    # Post Survey
    'satisfaction': ["Strongly Disagree", "Disagree", "Slightly Disagree", "Neutral", "Slightly Agree", "Agree", "Strongly Agree"],
    'psychological_ownership': ["Strongly Disagree", "Disagree", "Slightly Disagree", "Neutral", "Slightly Agree", "Agree", "Strongly Agree"],
    'perceived_effort': ["Very Low", "Low", "Slightly Low", "Neutral", "Slightly High", "High", "Very High"],
    'sense_of_agency': ["Strongly Disagree", "Disagree", "Slightly Disagree", "Neutral", "Slightly Agree", "Agree", "Strongly Agree"],
    'sense_of_negative_agency': ["Strongly Disagree", "Disagree", "Slightly Disagree", "Neutral", "Slightly Agree", "Agree", "Strongly Agree"],
    'subjective_trust': ["Strongly Disagree", "Disagree", "Slightly Disagree", "Neutral", "Slightly Agree", "Agree", "Strongly Agree"],
    'tias': ["Strongly Disagree", "Disagree", "Slightly Disagree", "Neutral", "Slightly Agree", "Agree", "Strongly Agree"],
    'noai_familiar': ["Strongly Disagree", "Disagree", "Slightly Disagree", "Neutral", "Slightly Agree", "Agree", "Strongly Agree"],
    'noai_unfamiliar': ["Strongly Disagree", "Disagree", "Slightly Disagree", "Neutral", "Slightly Agree", "Agree", "Strongly Agree"]
}

def get_numeric_value(text, section_id):
    """
    Maps response text to its 1-based index in the defined scale for the section.
    Returns original text if mapping fails.
    """
    if section_id not in SCALES:
        # print(f"DEBUG: Section '{section_id}' not in SCALES")
        return text
    
    try:
        if text in SCALES[section_id]:
            return SCALES[section_id].index(text) + 1
        return text
    except Exception:
        return text

def extract_section_id(key):
    """
    Extracts the base section ID from a flattened key.
    Examples:
    'ai_anxiety_scale_item0' -> 'ai_anxiety_scale'
    'qaium_sub0_item1' -> 'qaium'
    """
    # Remove _subX_itemY or _itemY
    base = re.sub(r'_sub\d+_item\d+$', '', key)
    base = re.sub(r'_item\d+$', '', base)
    return base

def flatten_survey_data(data, prefix=''):
    """Flatten nested dictionary with simplified keys and mapped values"""
    out = {}
    if not isinstance(data, dict):
        return {}
        
    for key, value in data.items():
        # Handle key renaming for export columns
        export_key_base = key
        # Explicit renaming for old key 'ai_expectancy_value' -> 'qaium'
        if key == 'ai_expectancy_value':
            export_key_base = 'qaium'

        if isinstance(value, dict):
            # If nested (section -> items), flatten recursively
            for item_key, item_val in value.items():
                full_key = f"{export_key_base}_{item_key}"
                section_id = key # Use original key for lookup
                mapped_val = get_numeric_value(item_val, section_id)
                out[f"{prefix}{full_key}"] = mapped_val
        else:
            # If flat
            section_id = extract_section_id(key)
            mapped_val = get_numeric_value(value, section_id)
            
            # Simple string replacement for key renaming in flat keys
            final_key = key.replace('ai_expectancy_value', 'qaium')
            out[f"{prefix}{final_key}"] = mapped_val
            
    return out


def get_mode_label(data):
    mode = data.get('experimentMode', '')
    persona = data.get('personaType', '')
    fam_status = data.get('aiFamiliarity', '') # 'familiar', 'unfamiliar'
    
    if not fam_status:
         if persona == 'gpt': fam_status = 'familiar'
         elif persona == 'generic': fam_status = 'unfamiliar'
    
    label = "Unknown"
    
    if mode == 'no_ai':
        if fam_status == 'familiar':
            label = 'No AI - Familiar'
        else:
            label = 'No AI - Unfamiliar'
            
    elif mode == 'automated':
        if fam_status == 'familiar':
            label = 'Automated AI - Familiar'
        else:
             label = 'Automated AI - Unfamiliar'
             
    elif mode == 'tradeoff':
         if fam_status == 'familiar':
             label = 'AI Sliders - Familiar'
         else:
             label = 'AI Sliders - Unfamiliar'
             
    return label

def milli_to_sec(ms):
    if ms is None:
        return 0
    return round(ms / 1000, 2)

def fetch_and_export():
    print("Fetching data from Firestore...")
    
    experiments_ref = db.collection('experiments')
    docs = experiments_ref.stream()
    
    all_rows = []
    
    # We will gather all possible pre and post keys across all docs to ensure consistent headers
    all_pre_keys = set()
    all_post_keys = set()

    for doc in docs:
        data = doc.to_dict()
        mode_label = get_mode_label(data)
        
        # 1. Base Fields
        prolific_id = data.get('prolificPID', 'N/A')
        
        submitted_at = data.get('completedAt')
        date_str = ''
        if submitted_at:
             try:
                 if hasattr(submitted_at, 'strftime'):
                     date_str = submitted_at.strftime('%Y-%m-%d %H:%M:%S')
                 elif isinstance(submitted_at, (int, float)):
                     date_str = datetime.datetime.fromtimestamp(submitted_at/1000.0).strftime('%Y-%m-%d %H:%M:%S')
             except:
                 date_str = str(submitted_at)
        
        # 2. Durations
        phase_durations = data.get('phaseDurations', {})
        t_pre = milli_to_sec(phase_durations.get('PRE_SURVEY', 0))
        t_post = milli_to_sec(phase_durations.get('POST_SURVEY', 0))
        t_slider_adj = milli_to_sec(phase_durations.get('SLIDER_ADJUSTMENT', 0))
        
        start_time = data.get('startTime')
        completed_at_ts = data.get('completedAt')
        if start_time and completed_at_ts and isinstance(start_time, (int, float)) and isinstance(completed_at_ts, (int, float)):
             t_total = round((completed_at_ts - start_time) / 1000, 2)
        else:
             total_ms = sum([v for v in phase_durations.values() if isinstance(v, (int, float))])
             t_total = round(total_ms / 1000, 2)

        # Tab Stats
        tab_stats = data.get('tabStats', {})
        t_article = milli_to_sec(tab_stats.get('article', {}).get('totalTime', 0))
        t_writing = milli_to_sec(tab_stats.get('editor', {}).get('totalTime', 0))
        t_ai = milli_to_sec(tab_stats.get('ai', {}).get('totalTime', 0))
        
        # 3. Sliders Logic
        # "experiment_sliders": json of slider choices during experiment
        # "post_sliders_adjustments": json of changes if changed else "NO CHANGE"
        
        ai_config = data.get('aiConfig', None)
        experiment_sliders_val = json.dumps(ai_config) if ai_config else ""
        
        slider_adj_data = data.get('sliderAdjustmentData', {})
        post_sliders_adj_val = "NO CHANGE"
        if slider_adj_data.get('changed') is True:
             # Include the whole adjustment data or just the final sliders?
             # User said: "with the json if changed". imply the content.
             post_sliders_adj_val = json.dumps(slider_adj_data['final_sliders'])
        
        
        # 4. Questionnaire Data (Flattened and Mapped to Numbers)
        pre_flat = flatten_survey_data(data.get('preSurveyData', {}), prefix='pre_')
        post_flat = flatten_survey_data(data.get('postSurveyData', {}), prefix='post_')
        
        all_pre_keys.update(pre_flat.keys())
        all_post_keys.update(post_flat.keys())

        # 5. Extra JSON (keeping just in case, but user seems focused on specific cols now)
        meta_info = {
            'mode': data.get('experimentMode'),
            'persona': data.get('personaType'),
            'condition': data.get('conditionGroup'),
            'familiarity': data.get('aiFamiliarity')
        }
        
        row = {
            'Prolific ID': prolific_id,
            'Group': mode_label,
            'Date': date_str,
            'Time Pre-Questionnaire': t_pre,
            'Time Experiment (Total)': t_total,
            'Time Post-Questionnaire': t_post,
            'Time Article': t_article,
            'Time Writing': t_writing,
            'Time AI': t_ai,
            'Time Slider Adjustment': t_slider_adj,
            'experiment_sliders': experiment_sliders_val,
            'post_sliders_adjustments': post_sliders_adj_val
        }
        
        row.update(pre_flat)
        row.update(post_flat)
        
        all_rows.append(row)

    # Output to CSV
    output_dir = 'exported_data'
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)
        
    # Sort survey columns to be consistent
    sorted_pre = sorted(list(all_pre_keys))
    sorted_post = sorted(list(all_post_keys))
    
    # Ordered Fieldnames: Pre columns FIRST, then Post columns
    fieldnames = [
        'Prolific ID', 'Group', 'Date', 
        'Time Pre-Questionnaire', 'Time Experiment (Total)', 'Time Post-Questionnaire', 
        'Time Article', 'Time Writing', 'Time AI', 'Time Slider Adjustment'
    ] + sorted_pre + sorted_post + ['experiment_sliders', 'post_sliders_adjustments']

    categories = {}
    for r in all_rows:
        g = r['Group']
        if g not in categories: categories[g] = []
        categories[g].append(r)
        
    for cat, rows in categories.items():
        filename = f"{cat.replace(' ', '_').replace('-', '').lower()}.csv"
        filepath = os.path.join(output_dir, filename)
        
        with open(filepath, 'w', newline='', encoding='utf-8') as csvfile:
            writer = csv.DictWriter(csvfile, fieldnames=fieldnames, extrasaction='ignore')
            writer.writeheader()
            writer.writerows(rows)
            
        print(f"Exported {len(rows)} rows to {filepath}")
        
    print("Done.")

if __name__ == '__main__':
    fetch_and_export()
