const sheets_url = 'https://docs.google.com/spreadsheets/d/19-pUUnFu9k6gnH3-fZ59TZ_extVyfRJD1ET8saUCqjo/edit?gid=0#gid=0'

export def save-known [game_path: string] {
  let html = http get https://www.kezarts.com/games/($game_path)/
  let raw_url = $html | query web -q "iframe" -a "src" | get 0
  mut index_html = http get $raw_url
  $index_html = $index_html | str replace "\n(function (a, b, c) {" "\n(function (a, b, c) {return;"
  $index_html = $index_html | str replace 'window._runGame=false' 'window._runGame=true'
  let start_index = ($index_html | str index-of '=true;') + 6
  let end_index = ($index_html | str index-of '</script>') - 1
  let start = $index_html | str substring ..$start_index
  let end = $index_html | str substring $end_index..
  $index_html = $start + "\n" + $end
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

def get-file [game_path: string, path: string] {
  http get ($'($game_path)/Package/($path)' | url encode)
}

def print-failed-to-fetch [] {
  print -e $'(ansi red)Failed to fetch(ansi reset)'
}

def fetch-special [game_path: string, path: string, current_ext: string, fallback_ext: string] {
  try {
    get-file $game_path $path
  } catch {
    try {
      get-file (upgrade-ext $path $current_ext $fallback_ext) $path | save -f $path
    } catch {
      print-failed-to-fetch
    }
  }
}

export def save-dynamics [game_path: string, paths: list<string>] {
  for path in $paths {
    let path = $path
    print $'Fetching ($path)...'
    if ($path | str ends-with 'omw') {
      fetch-special $game_path $path 'omw' 'ogg'
    } else if ($path | str ends-with 'wom') {
      fetch-special $game_path $path 'wom' 'wav'
    } else {
      try {
        get-file $game_path $path | save -f $path
      } catch {
        print-failed-to-fetch
      }
    }
  }
}
