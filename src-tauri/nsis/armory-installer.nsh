!define MUI_BGCOLOR "000000"
!define MUI_TEXTCOLOR "FFD700"
!define MUI_CUSTOMFUNCTION_GUIINIT ArmoryGuiInit
XPStyle off

Function ArmoryGuiInit
  GetDlgItem $0 $HWNDPARENT 1
  SetCtlColors $0 000000 FFD700
  GetDlgItem $0 $HWNDPARENT 2
  SetCtlColors $0 FFD700 000000
  GetDlgItem $0 $HWNDPARENT 3
  SetCtlColors $0 000000 FFD700
FunctionEnd
