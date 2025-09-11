#!/bin/bash
# Custom Attractive Claude Code Status Line
# Enhanced design with improved visual hierarchy and performance
# Features: directory, git status, model info, BMAD framework, session metrics, context tracking

input=$(cat)
log_debug() { [ "${DEBUG:-0}" = "1" ] && echo "[DEBUG] $*" >&2; }
log_debug "Input received: ${#input} characters"

# ---- Enhanced Color Palette ----
use_color=1
[ -n "$NO_COLOR" ] && use_color=0

# Modern color scheme with better contrast
dir_color() { [ "$use_color" -eq 1 ] && printf '\033[38;5;117m'; }     # bright blue
model_color() { [ "$use_color" -eq 1 ] && printf '\033[38;5;213m'; }   # bright magenta
version_color() { [ "$use_color" -eq 1 ] && printf '\033[38;5;221m'; } # golden yellow
bmad_color() { [ "$use_color" -eq 1 ] && printf '\033[38;5;75m'; }     # sky blue
cost_color() { [ "$use_color" -eq 1 ] && printf '\033[38;5;120m'; }    # bright green
time_color() { [ "$use_color" -eq 1 ] && printf '\033[38;5;215m'; }    # orange
burn_color() { [ "$use_color" -eq 1 ] && printf '\033[38;5;203m'; }    # coral red
token_color() { [ "$use_color" -eq 1 ] && printf '\033[38;5;159m'; }   # light cyan
git_color() { [ "$use_color" -eq 1 ] && printf '\033[38;5;121m'; }     # aqua green
success_color() { [ "$use_color" -eq 1 ] && printf '\033[38;5;46m'; }  # bright green
warning_color() { [ "$use_color" -eq 1 ] && printf '\033[38;5;226m'; } # bright yellow
danger_color() { [ "$use_color" -eq 1 ] && printf '\033[38;5;196m'; }  # bright red
muted_color() { [ "$use_color" -eq 1 ] && printf '\033[38;5;245m'; }   # gray
rst() { [ "$use_color" -eq 1 ] && printf '\033[0m'; }

# Visual separators
separator() { printf '%s │ %s' "$(muted_color)" "$(rst)"; }
section_start() { printf '%s▸ %s' "$(muted_color)" "$(rst)"; }

# ---- basic info extraction ----
if command -v jq >/dev/null 2>&1; then
  log_debug "jq found, parsing JSON input"
  current_dir=$(echo "$input" | jq -r '.workspace.current_dir // .cwd // "unknown"' 2>/dev/null | sed "s|^$HOME|~|g")
  model_name=$(echo "$input" | jq -r '.model.display_name // "Claude"' 2>/dev/null)
  model_version=$(echo "$input" | jq -r '.model.version // ""' 2>/dev/null)
  session_id=$(echo "$input" | jq -r '.session_id // ""' 2>/dev/null)
  log_debug "Parsed: dir=${current_dir:-}, model=${model_name:-}, version=${model_version:-}, session=${session_id:-}"
else
  log_debug "jq not found, using defaults"
  current_dir="unknown"
  model_name="Claude"
  model_version=""
  session_id=""
fi

# ---- Enhanced Git Info ----
git_branch=""
git_status=""
git_changes=""

if git rev-parse --git-dir >/dev/null 2>&1; then
  git_branch=$(git branch --show-current 2>/dev/null || git rev-parse --short HEAD 2>/dev/null)
  
  # Get git status for visual indicators
  if [ -n "$git_branch" ]; then
    git_status_output=$(git status --porcelain 2>/dev/null)
    
    if [ -n "$git_status_output" ]; then
      modified=$(echo "$git_status_output" | grep -c "^ M\|^M ")
      added=$(echo "$git_status_output" | grep -c "^A ")
      deleted=$(echo "$git_status_output" | grep -c "^ D\|^D ")
      untracked=$(echo "$git_status_output" | grep -c "^??")
      
      git_changes=""
      [ "$modified" -gt 0 ] && git_changes="${git_changes}~${modified}"
      [ "$added" -gt 0 ] && git_changes="${git_changes}+${added}"
      [ "$deleted" -gt 0 ] && git_changes="${git_changes}-${deleted}"
      [ "$untracked" -gt 0 ] && git_changes="${git_changes}?${untracked}"
      
      if [ -n "$git_changes" ]; then
        git_status="●"  # dirty indicator
      else
        git_status="✓"  # clean indicator
      fi
    else
      git_status="✓"    # clean
    fi
  fi
fi

# ---- BMAD framework detection ----
bmad_phase=""
bmad_stories=""
bmad_agent=""

if [ -f "bmad-core/core-config.yaml" ] || [ -f "CLAUDE.md" ]; then
  # Detect current BMAD phase
  if [ -f "CLAUDE.md" ]; then
    if grep -q "Planning Phase" CLAUDE.md 2>/dev/null; then
      bmad_phase="Planning"
    elif grep -q "Development Phase" CLAUDE.md 2>/dev/null; then
      bmad_phase="Development"
    fi
  fi
  
  # Count active stories
  bmad_stories=$(find . -name "story-*.md" -exec grep -l "Status: In Progress\|Status: Ready" {} \; 2>/dev/null | wc -l | tr -d ' ')
  [ -z "$bmad_stories" ] && bmad_stories=0
  
  # Detect current agent from recent git commits
  if git log --oneline -1 2>/dev/null | grep -qi "analyst\|pm\|architect\|dev\|qa\|scrum"; then
    bmad_agent=$(git log --oneline -1 2>/dev/null | grep -oi "analyst\|pm\|architect\|dev\|qa\|scrum" | head -1)
  fi
fi

# ---- ccusage integration with detailed parsing ----
ccusage_session_cost=""
ccusage_daily_cost=""
ccusage_burn_rate=""
ccusage_session_time=""
ccusage_block_time=""
ccusage_tokens=""
ccusage_burn_rate_tpm=""

if command -v npx >/dev/null 2>&1; then
  ccusage_raw=$(echo "$input" | npx -y ccusage statusline 2>/dev/null || echo "")
  
  if [ -n "$ccusage_raw" ]; then
    # Parse cost components
    ccusage_session_cost=$(echo "$ccusage_raw" | grep -o '\$[0-9.]\+ session' | head -1)
    ccusage_daily_cost=$(echo "$ccusage_raw" | grep -o '\$[0-9.]\+ today' | head -1)
    ccusage_burn_rate=$(echo "$ccusage_raw" | grep -o '\$[0-9.]\+/hr' | head -1)
    
    # Parse time components
    ccusage_session_time=$(echo "$ccusage_raw" | grep -o '[0-9]\+h [0-9]\+m\|[0-9]\+m\|[0-9]\+h' | head -1)
    ccusage_block_time=$(echo "$ccusage_raw" | grep -o 'block ([^)]*left)' | sed 's/block (\([^)]*\))/\1/' | head -1)
    
    # Parse token information
    ccusage_tokens=$(echo "$ccusage_raw" | grep -o '[0-9,]\+ tok\|[0-9,]\+ tokens' | head -1)
    ccusage_burn_rate_tpm=$(echo "$ccusage_raw" | grep -o '[0-9,]\+ tpm' | head -1)
    
    # Use block time if no session time found
    if [ -z "$ccusage_session_time" ] && [ -n "$ccusage_block_time" ]; then
      ccusage_session_time="$ccusage_block_time"
    fi
  fi
fi

# ---- Session time calculation from Claude session files ----
session_duration=""

if [ -n "$session_id" ] && command -v jq >/dev/null 2>&1; then
  project_dir=$(echo "$current_dir" | sed "s|~|$HOME|g" | sed 's|/|-|g' | sed 's|^-||')
  session_file="$HOME/.claude/projects/${project_dir}/${session_id}.jsonl"
  
  if [ -f "$session_file" ]; then
    first_timestamp=$(head -1 "$session_file" | jq -r '.timestamp // empty' 2>/dev/null)
    
    if [ -n "$first_timestamp" ]; then
      if [[ "$first_timestamp" =~ ^[0-9]+$ ]]; then
        session_start_epoch="$first_timestamp"
      else
        session_start_epoch=$(date -d "$first_timestamp" +%s 2>/dev/null || echo "")
      fi
      
      if [ -n "$session_start_epoch" ]; then
        current_epoch=$(date +%s)
        duration_seconds=$((current_epoch - session_start_epoch))
        
        if [ "$duration_seconds" -ge 3600 ]; then
          hours=$((duration_seconds / 3600))
          minutes=$(((duration_seconds % 3600) / 60))
          session_duration="${hours}h ${minutes}m"
        elif [ "$duration_seconds" -ge 60 ]; then
          minutes=$((duration_seconds / 60))
          session_duration="${minutes}m"
        else
          session_duration="${duration_seconds}s"
        fi
      fi
    fi
  fi
fi

# ---- context window calculation ----
context_tokens=0
context_pct=0
total_input_tokens=0
total_output_tokens=0

get_max_context() {
  local model_name="$1"
  case "$model_name" in
    *"Opus 4"*|*"opus 4"*|*"Opus"*|*"opus"*)
      echo "200000" ;;
    *"Sonnet 4"*|*"sonnet 4"*|*"Sonnet 3.5"*|*"sonnet 3.5"*|*"Sonnet"*|*"sonnet"*)
      echo "200000" ;;
    *"Haiku 3.5"*|*"haiku 3.5"*|*"Haiku 4"*|*"haiku 4"*|*"Haiku"*|*"haiku"*)
      echo "200000" ;;
    *"Claude 3 Haiku"*|*"claude 3 haiku"*)
      echo "100000" ;;
    *"Claude"*|*"claude"*)
      echo "200000" ;;
    *)
      echo "200000" ;;
  esac
}

MAX_CONTEXT=$(get_max_context "$model_name")

context_progress_bar() {
  local remaining_pct="$1"
  local width="$2"
  [ "$remaining_pct" -lt 0 ] && remaining_pct=0
  [ "$remaining_pct" -gt 100 ] && remaining_pct=100
  
  local filled=$(( remaining_pct * width / 100 ))
  local empty=$(( width - filled ))
  
  printf '%*s' "$filled" '' | tr ' ' '■'
  printf '%*s' "$empty" '' | tr ' ' '□'
}

if [ -n "$session_id" ] && command -v jq >/dev/null 2>&1; then
  project_dir=$(echo "$current_dir" | sed "s|~|$HOME|g" | sed 's|/|-|g' | sed 's|^-||')
  session_file="$HOME/.claude/projects/${project_dir}/${session_id}.jsonl"
  
  if [ -f "$session_file" ]; then
    latest_tokens=$(cat "$session_file" | jq -r 'select(.message.usage) | .message.usage | ((.input_tokens // 0) + (.cache_read_input_tokens // 0))' 2>/dev/null | tail -1)
    total_input_tokens=$(cat "$session_file" | jq -r 'select(.message.usage) | .message.usage | ((.input_tokens // 0) + (.cache_read_input_tokens // 0))' 2>/dev/null | awk '{sum+=$1} END {print sum+0}')
    total_output_tokens=$(cat "$session_file" | jq -r 'select(.message.usage) | .message.usage.output_tokens // 0' 2>/dev/null | awk '{sum+=$1} END {print sum+0}')
    
    if [ -n "$latest_tokens" ] && [ "$latest_tokens" -ne 0 ]; then
      context_tokens=$latest_tokens
      context_pct=$(( context_tokens * 100 / MAX_CONTEXT ))
    fi
  fi
fi

# ---- Smart Color Functions ----
get_burn_rate_color() {
  local burn_rate="$1"
  local rate_num=$(echo "$burn_rate" | grep -o '[0-9,]\+' | tr -d ',' | head -1)
  
  if [ -n "$rate_num" ] && [ "$rate_num" -gt 0 ]; then
    if [ "$rate_num" -gt 5000 ]; then
      danger_color
    elif [ "$rate_num" -gt 2000 ]; then
      warning_color
    else
      success_color
    fi
  else
    token_color
  fi
}

get_context_color() {
  local remaining_pct="$1"
  if [ "$remaining_pct" -lt 20 ]; then
    danger_color
  elif [ "$remaining_pct" -lt 40 ]; then
    warning_color
  else
    success_color
  fi
}

get_git_status_color() {
  local status="$1"
  if [ "$status" = "✓" ]; then
    success_color
  else
    warning_color
  fi
}

# ---- Render Enhanced Status Line ----
printf '\033[0m'  # reset colors

# ═══ Primary Section: Location & Project Info ═══
printf '🏠 %s%s%s' "$(dir_color)" "$current_dir" "$(rst)"

# Enhanced Git Information
if [ -n "$git_branch" ]; then
  separator
  git_status_color=$(get_git_status_color "$git_status")
  printf '🌿 %s%s%s %s%s%s' "$(git_color)" "$git_branch" "$(rst)" "$git_status_color" "$git_status" "$(rst)"
  
  if [ -n "$git_changes" ]; then
    printf '%s[%s]%s' "$(muted_color)" "$git_changes" "$(rst)"
  fi
fi

# Model & Version
separator
printf '🤖 %s%s%s' "$(model_color)" "$model_name" "$(rst)"
if [ -n "$model_version" ] && [ "$model_version" != "null" ]; then
  printf '%sv%s%s' "$(version_color)" "$model_version" "$(rst)"
fi

# ═══ Secondary Section: Framework & Metrics ═══
printf '\n'
section_start

# BMAD Framework
if [ -n "$bmad_phase" ] || [ "$bmad_stories" -gt 0 ] || [ -n "$bmad_agent" ]; then
  printf '🎯 %sBMAD' "$(bmad_color)"
  
  if [ -n "$bmad_phase" ]; then
    printf '-%s' "$bmad_phase"
  fi
  
  if [ -n "$bmad_agent" ]; then
    printf ':%s' "$bmad_agent"
  fi
  
  if [ "$bmad_stories" -gt 0 ]; then
    printf ' (%s stories)' "$bmad_stories"
  fi
  
  printf '%s' "$(rst)"
  separator
fi

# Session Metrics
session_time_display=""
if [ -n "$session_duration" ]; then
  session_time_display="$session_duration"
elif [ -n "$ccusage_session_time" ]; then
  session_time_display="$ccusage_session_time"
fi

if [ -n "$session_time_display" ]; then
  printf '⏱️  %s%s%s' "$(time_color)" "$session_time_display" "$(rst)"
  separator
fi

# Cost & Usage
if [ -n "$ccusage_session_cost" ] || [ -n "$ccusage_daily_cost" ]; then
  printf '💎 %s' "$(cost_color)"
  
  if [ -n "$ccusage_session_cost" ]; then
    printf '%s' "$ccusage_session_cost"
  fi
  
  if [ -n "$ccusage_daily_cost" ]; then
    [ -n "$ccusage_session_cost" ] && printf '/'
    printf '%s' "$ccusage_daily_cost"
  fi
  
  if [ -n "$ccusage_burn_rate" ]; then
    printf ' (%s)' "$ccusage_burn_rate"
  fi
  
  printf '%s' "$(rst)"
  separator
fi

# Performance Indicators
if [ -n "$ccusage_burn_rate_tpm" ]; then
  burn_rate_color=$(get_burn_rate_color "$ccusage_burn_rate_tpm")
  printf '⚡ %s%s%s' "$burn_rate_color" "$ccusage_burn_rate_tpm" "$(rst)"
  separator
fi

# Token Statistics
if [ -n "$ccusage_tokens" ] || [ "$total_input_tokens" -gt 0 ]; then
  printf '📊 %s' "$(token_color)"
  
  if [ -n "$ccusage_tokens" ]; then
    printf '%s' "$ccusage_tokens"
  elif [ "$total_input_tokens" -gt 0 ]; then
    total_tokens=$((total_input_tokens + total_output_tokens))
    if [ "$total_tokens" -ge 1000000 ]; then
      printf '%.1fM tok' "$(echo "scale=1; $total_tokens / 1000000" | bc 2>/dev/null || echo "$((total_tokens / 1000000))")"
    elif [ "$total_tokens" -ge 1000 ]; then
      printf '%dk tok' "$((total_tokens / 1000))"
    else
      printf '%d tok' "$total_tokens"
    fi
  fi
  
  printf '%s' "$(rst)"
fi

# ═══ Context Window Status ═══
printf '\n'
section_start

if [ "$context_tokens" -gt 0 ]; then
  remaining_pct=$(( 100 - context_pct ))
  context_color=$(get_context_color "$remaining_pct")
  context_bar=$(context_progress_bar "$remaining_pct" 12)
  
  printf '🧠 Context: %s%d%% remaining [%s]%s' "$context_color" "$remaining_pct" "$context_bar" "$(rst)"
else
  printf '🧠 Context: %sFresh Session%s' "$(success_color)" "$(rst)"
fi

printf '\n'
