# List files larger than 128 bytes
function Get-Report {
    param([string]$Folder)
    Get-ChildItem -Path $Folder -File |
        Where-Object { $_.Length -gt 128 } |
        Select-Object -Property Name, Length
}
Get-Report -Folder $HOME
