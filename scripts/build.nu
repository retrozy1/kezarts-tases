type Input = record<name: string, key: string>
type Game = record<name: string, inputs: list<Input>>

let basic_movement: list<Input> = [
  [name key];
  [Left a]
  [Right d]
  [Jump w]
]

let games: list<Game> = [
  [name inputs];
  [wintergifts [
    ...$basic_movement
    { name: Grab, key: c }
  ]]
  [miniblocksdx [
    [name key];
    [Jump w]
    [Switch x]
  ]]
  [gemtwins [
    ...$basic_movement
    { name: Switch, key: c }
  ]]
  [emeraldandambercrystalland [
    ...$basic_movement
    { name: Down, key: s }
  ]]
  [fireblobwinter $basic_movement]
  [slimeknight [
    [name key];
    [Jump x]
    [Throw s]
  ]]
  [spaceburst [
    ...$basic_movement
    { name: Burst, key: c }
  ]]
]

for {$name, $inputs} in $games {
  let new_path = $'tases/($name)'
  mkdir $new_path
  cp -r $'games/($name)/*' $new_path
  let package_path = $'($new_path)/Package'
  let script_path = $'($package_path)/game.js'
  let game_file = open -r $script_path
  $"window.inputs = ($inputs | to json -r);\n($game_file)" | save -f $script_path
  let html_path = $'($package_path)/game.html'
  let finding = 'src="game.js"></script>'
  let html = open -r $html_path
  $html
  | str replace $finding $"($finding)\n<script type=\"text/javascript\" src=\"../../../dist/index.js\"></script>\n"
  | save -f $html_path
}
