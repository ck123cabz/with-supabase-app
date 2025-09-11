# BMAD Brainstorming System - Installation Guide

This guide walks you through setting up and configuring the BMAD brainstorming slash command system for Claude Code.

## Prerequisites

### Required Environment
- **Claude Code CLI:** Latest version with slash command support
- **File System Access:** Read/write permissions for project directories  
- **MCP Server Support:** Pieces, Notion, and Airtable MCPs configured (optional but recommended)

### Recommended Setup
- **Project Directory:** Active in `/Users/s0mebody/Documents/code-projects/life_automation`
- **Brainstorm Sessions Folder:** `brainstorm-sessions/` directory available
- **Memory Integration:** Pieces MCP configured and connected
- **Documentation Sync:** Notion workspace accessible
- **Analytics Tracking:** Airtable workspace configured

## Installation Process

### Step 1: Verify File Structure
The system files are already installed in your `.claude/commands/brainstorm/` directory. Verify the structure:

```
.claude/commands/brainstorm/
├── brainstorm.md                    # Main command entry point
├── workflows/                       # Individual workflow implementations
│   ├── new-project.md
│   ├── resume-project.md  
│   ├── save-current.md
│   └── load-here.md
├── templates/                       # Project and session templates
│   ├── project-template.json
│   └── session-template.json
├── config/                          # System configuration
│   └── command-config.json
├── utils/                          # Utility functions
│   ├── checkpoint-manager.md
│   └── context-preservation.md
├── integrations/                   # MCP integrations
│   ├── pieces-mcp.md
│   ├── notion-sync.md
│   └── airtable-tracking.md
├── testing/                        # Testing framework
│   └── test-framework.md
├── README.md                       # System documentation
└── INSTALLATION-GUIDE.md          # This file
```

### Step 2: Test Basic Functionality
Verify the basic system works:

1. **Open Claude Code** in your life_automation project directory
2. **Execute the command:** `/brainstorm`
3. **Verify menu displays** with 4 workflow options
4. **Test navigation** by selecting different options

Expected result: Interactive menu displays within 500ms with clear workflow descriptions.

### Step 3: Create Test Project Structure
Set up the brainstorm sessions directory if it doesn't exist:

```bash
mkdir -p brainstorm-sessions
```

Test project creation:
1. Execute `/brainstorm`
2. Select "Option 1: Start New Project"  
3. Provide test project information
4. Verify folder structure creation

### Step 4: Configure MCP Integrations (Optional)

#### Pieces MCP Setup
If you have Pieces MCP configured:
1. Verify connection: Test if Pieces MCP responds to queries
2. Enable memory integration in `config/command-config.json`:
   ```json
   "pieces": {
     "enabled": true,
     "memorySync": "bidirectional"
   }
   ```

#### Notion Integration Setup  
If you have Notion MCP configured:
1. Verify workspace access permissions
2. Enable Notion sync in configuration:
   ```json
   "notion": {
     "enabled": true,
     "pageSync": "selective"
   }
   ```

#### Airtable Integration Setup
If you have Airtable MCP configured:
1. Verify database access permissions
2. Enable analytics tracking:
   ```json
   "airtable": {
     "enabled": true,  
     "dataSync": "metrics-only"
   }
   ```

## Configuration Options

### Performance Tuning
Edit `.claude/commands/brainstorm/config/command-config.json`:

**Response Time Targets:**
```json
"performanceSettings": {
  "responseTargets": {
    "menuDisplay": "500ms",
    "workflowInitiation": "3s", 
    "contextLoading": "5s",
    "checkpointCreation": "2s"
  }
}
```

**Resource Limits:**
```json
"resourceLimits": {
  "maxConcurrentSessions": 5,
  "maxContextSize": "50MB",
  "maxCheckpointHistory": 100
}
```

### User Experience Settings
Customize interaction preferences:

**Interaction Style:**
```json
"interactionStyle": {
  "verbosity": "balanced",           # concise|balanced|detailed
  "confirmations": "major-actions-only",
  "progressIndicators": "enabled",
  "errorReporting": "detailed-helpful"
}
```

**Navigation Flow:**
```json
"navigationFlow": {
  "backNavigation": "enabled",
  "shortcutKeys": "enabled",
  "contextualHelp": "enabled", 
  "breadcrumbs": "enabled"
}
```

### Integration Preferences
Configure external system connections:

**MCP Server Settings:**
```json
"mcpServers": {
  "pieces": {
    "enabled": true,
    "memorySync": "bidirectional",
    "searchIntegration": true
  },
  "notion": {
    "enabled": true,
    "pageSync": "selective",
    "bidirectionalUpdates": false
  },
  "airtable": {
    "enabled": true,
    "dataSync": "metrics-only", 
    "automations": true
  }
}
```

## Validation and Testing

### Quick System Check
Run basic validation:

1. **Command Accessibility:** `/brainstorm` displays menu
2. **Workflow Navigation:** All 4 options accessible and functional
3. **Project Creation:** New projects create proper folder structure
4. **Context Preservation:** Checkpoints save and restore correctly
5. **Integration Connectivity:** MCP servers respond appropriately

### Performance Validation
Test performance targets:

```markdown
Performance Checklist:
□ Menu displays in <500ms
□ New project creation completes in <10s
□ Context loading completes in <5s  
□ Checkpoint creation completes in <2s
□ Agent handoffs complete in <1s
```

### Integration Testing
Verify external system connections:

```markdown  
Integration Checklist:
□ Pieces MCP: Memory creation and retrieval working
□ Notion: Page creation and sync functional
□ Airtable: Data tracking and analytics active
□ File System: Read/write permissions correct
□ Claude Code Tools: All tools accessible and working
```

## Customization Guide

### Project Templates
Customize project structure by editing `templates/project-template.json`:

**Folder Structure Modification:**
```json
"folderStructure": {
  "directories": [
    "raw-data",
    "analysis", 
    "synthesis",
    "artifacts",
    "custom-folder"    // Add your custom directories
  ]
}
```

**BMAD Phase Configuration:**
```json
"bmadConfiguration": {
  "phases": {
    "breakthrough": {
      "objectives": [
        "Your custom breakthrough objectives"
      ]
    }
  }
}
```

### Agent Configuration  
Customize agent behaviors in the project template:

**Agent Roles and Responsibilities:**
```json
"agentConfiguration": {
  "defaultAgents": [
    {
      "role": "Custom Research Agent",
      "responsibilities": [
        "Specialized research focus",
        "Domain-specific analysis"
      ]
    }
  ]
}
```

### Workflow Customization
Modify workflow behaviors by editing individual workflow files in `workflows/`:

- `new-project.md` - New project creation process
- `resume-project.md` - Project resumption workflow  
- `save-current.md` - Chat conversion process
- `load-here.md` - Context loading and merging

## Troubleshooting Common Issues

### Installation Issues

**Problem:** `/brainstorm` command not recognized
**Solution:** 
- Verify file location: `.claude/commands/brainstorm/brainstorm.md`
- Check Claude Code version supports slash commands
- Restart Claude Code session

**Problem:** Menu displays but options don't work  
**Solution:**
- Check all workflow files present in `workflows/` directory
- Verify file permissions allow reading
- Review error messages for specific workflow issues

### Configuration Issues

**Problem:** MCP integrations not working
**Solution:**
- Verify MCP servers are running and accessible
- Check credentials and permissions in MCP server configurations
- Test MCP server connectivity independently
- Review integration settings in `config/command-config.json`

**Problem:** Performance slower than expected
**Solution:** 
- Check available system resources (memory, disk space)
- Review performance settings in configuration
- Disable optional integrations temporarily
- Clear old checkpoints and cached data

### Runtime Issues

**Problem:** Context loading fails or incomplete
**Solution:**
- Verify checkpoint files exist and are not corrupted
- Check file system permissions
- Review session metadata for consistency  
- Try loading from earlier checkpoint

**Problem:** Agent coordination problems
**Solution:**
- Reset agent configurations to defaults
- Clear agent memory states
- Verify agent definitions in templates
- Check for memory corruption in checkpoints

## Maintenance and Updates

### Regular Maintenance Tasks

**Weekly:**
- Review and clean old checkpoints (>30 days)
- Validate system performance metrics
- Check MCP integration health
- Update configuration as needed

**Monthly:**
- Analyze usage patterns and optimization opportunities
- Review and update templates based on usage
- Backup important project data
- Plan system improvements

### Configuration Backup
Backup your customizations:

```bash
# Backup entire brainstorm system
cp -r .claude/commands/brainstorm brainstorm-backup-$(date +%Y%m%d)

# Backup just configurations  
cp .claude/commands/brainstorm/config/command-config.json config-backup-$(date +%Y%m%d).json
```

### Update Procedure
When system updates are available:

1. **Backup current configuration** and customizations
2. **Test update** in non-production environment if possible  
3. **Apply update** following provided update instructions
4. **Restore customizations** and verify functionality
5. **Run validation tests** to ensure proper operation

## Getting Support

### Self-Diagnosis
1. **Check README.md** for usage instructions and troubleshooting
2. **Review configuration files** for proper setup
3. **Run test framework** to identify specific issues
4. **Check system logs** for error messages and warnings

### Documentation Resources
- **README.md:** Complete system overview and features
- **Workflow files:** Detailed process documentation  
- **Template files:** Configuration and customization options
- **Integration files:** MCP server setup and usage
- **Test framework:** Validation and troubleshooting tools

### Issue Resolution Process
1. **Identify specific problem** with symptoms and error messages
2. **Check relevant documentation** for known issues and solutions
3. **Try recommended solutions** in order of complexity
4. **Verify resolution** with appropriate testing
5. **Document solution** for future reference

---

**Installation Complete!** 

Your BMAD brainstorming system is now ready to use. Start with `/brainstorm` and explore the powerful features for structured creative thinking and project development.