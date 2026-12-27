const sheets_url = 'https://docs.google.com/spreadsheets/d/19-pUUnFu9k6gnH3-fZ59TZ_extVyfRJD1ET8saUCqjo/edit?gid=0#gid=0'

export def save-known [game_path: string] {
  let html = http get https://www.kezarts.com/games/($game_path)/
  let raw_url = $html | query web -q "iframe" -a "src" | get 0
  mut index_html = http get $raw_url
  $index_html = $index_html | str replace "\n(function (a, b, c) {" "\n(function (a, b, c) {return;"
  $index_html | save -f index.html

  mkdir Package
  mkdir FilesGameMonetize

  http get $'($raw_url)/Package/view.js' | save -f Package/view.js
  mut fgm_main = http get $'($raw_url)/FilesGameMonetize/main.js'
  $fgm_main = $fgm_main | str replace '_allLevelsUnlocked=false' '_allLevelsUnlocked=true'
  $fgm_main = $fgm_main | str replace 'function(canTrigger){' 'function(canTrigger){return;'
  $fgm_main = $fgm_main | str replace -a 'sdk.showBanner();' ''
  $fgm_main = $fgm_main | str replace -a '+GAMES' 'TAS SHEETS'
  $fgm_main | save -f FilesGameMonetize/main.js

  http get $'($raw_url)/Package/game.html' | save -f Package/game.html

  mut game_script = http get $'($raw_url)/Package/game.js'
  $game_script = $game_script | str replace -a '+GAMES' 'TAS SHEETS'
  $game_script = $game_script | str replace -a 'https://kezarts.com/games' $sheets_url
  $game_script | save -f Package/game.js
  return $raw_url
}

def upgrade-ext [path: string, current: string, destination: string] {
  mut path = $path
  if ($path | str ends-with $current) {
    $path = ($path | str replace $current $destination)
    let end = ($path | split row '/' | last)
    $path = ($path | str replace $end $'($destination | str uppercase)/($end)')
  }
  $path
}

export def save-dynamics [game_path: string, paths: list<string>] {
  for path in $paths {
    mut path = $path
    $path = upgrade-ext $path 'omw' 'ogg'
    $path = upgrade-ext $path 'wom' 'wav'
    # $path = $path | str replace 'wom' 'wav'
    if ($path | str ends-with bgm.ogg) { continue }
    if ($path | str ends-with 'png') {
      print $'skipping ($path)'
      continue 
    }

    let full_path = $'($game_path)/Package/($path)' | url encode
    print $full_path
    http get $full_path | save -f $path
  }
}
