!macro backupOboData folder
  ${If} ${FileExists} "${folder}\OboData\*.*"
    Push $0
    Push $1
    Push $2
    Push $3

    GetFullPathName $0 "${folder}\.."
    GetFullPathName $3 "${folder}\."
    ${If} $0 == $3
      MessageBox MB_OK|MB_ICONSTOP "Install Obo in a dedicated folder so its data can be backed up safely." /SD IDOK
      SetErrorLevel 1
      Abort
    ${EndIf}

    StrCpy $1 1
    ${Do}
      StrCpy $2 "$0\Obo-data-backup-$1"
      ${IfNot} ${FileExists} "$2"
        ${ExitDo}
      ${EndIf}
      IntOp $1 $1 + 1
    ${Loop}

    StrCpy $3 "${folder}\OboData\obo.sqlite"
    ${If} ${FileExists} "$3"
      ; An exclusive open checks this profile without closing Obo in another folder.
      System::Call 'kernel32::CreateFileW(w r3, i 0x80000000, i 0, p 0, i 3, i 0, p 0) p.r0'
      ${If} $0 == -1
        MessageBox MB_OK|MB_ICONSTOP "Obo could not open this profile for backup. Close Obo and check access to its data folder, then try again." /SD IDOK
        SetErrorLevel 1
        Abort
      ${EndIf}
      System::Call 'kernel32::CloseHandle(p r0)'
      GetFullPathName $0 "${folder}\.."
    ${EndIf}

    ClearErrors
    Rename "${folder}\OboData" "$2"
    ${If} ${Errors}
      MessageBox MB_OK|MB_ICONSTOP "Obo could not back up its data. Close Obo and check that you can write to $0, then try again." /SD IDOK
      SetErrorLevel 1
      Abort
    ${EndIf}
    DetailPrint "Obo data backed up to $2"

    Pop $3
    Pop $2
    Pop $1
    Pop $0
  ${EndIf}
!macroend

; The outgoing uninstaller must move the profile before NSIS removes the application directory.
!macro customUnInstall
  !insertmacro backupOboData "$INSTDIR"
!macroend

!ifndef BUILD_UNINSTALLER

!macro customInit
  ${If} ${isForAllUsers}
    MessageBox MB_OK|MB_ICONSTOP "Obo must be installed for the current user so it can save data in its installation folder." /SD IDOK
    SetErrorLevel 1
    Abort
  ${EndIf}
  !insertmacro setInstallModePerUser
  StrCpy $hasPerMachineInstallation "0"
!macroend

!macro customInstallMode
  StrCpy $isForceCurrentInstall "1"
!macroend

!macro checkOboInstallFolder folder
  Push $6
  Push $7
  Push $8
  GetFullPathName $6 "${folder}\."
  GetFullPathName $7 "$APPDATA\Obo"
  ${DoWhile} $7 != ""
    GetFullPathName $8 "$7\."
    ${If} $6 == $8
      MessageBox MB_OK|MB_ICONSTOP "Choose a separate installation folder to preserve your previous Obo data in AppData." /SD IDOK
      SetErrorLevel 1
      Abort
    ${EndIf}
    ${GetParent} "$7" $7
  ${Loop}
  Pop $8
  Pop $7
  Pop $6
!macroend

; This section runs on confirmation, before electron-builder calls an older uninstaller.
!macro customHeader
  Section "-Obo data"
    !insertmacro checkOboInstallFolder "$INSTDIR"
    ReadRegStr $4 HKCU "${INSTALL_REGISTRY_KEY}" InstallLocation
    ${If} $4 != ""
      !insertmacro checkOboInstallFolder "$4"
    ${EndIf}

    CreateDirectory "$INSTDIR"
    ClearErrors
    GetTempFileName $0 "$INSTDIR"
    ${If} ${Errors}
      MessageBox MB_OK|MB_ICONSTOP "Choose an installation folder that your Windows account can write to." /SD IDOK
      SetErrorLevel 1
      Abort
    ${EndIf}
    Delete "$0"

    !insertmacro backupOboData "$INSTDIR"
    ${If} $4 != ""
      !insertmacro backupOboData "$4"
    ${EndIf}
  SectionEnd
!macroend

!endif
