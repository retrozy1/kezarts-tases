<script lang="ts">
  const Engine = (window as any).Engine;
  const Game = (window as any).Game ?? (window as any).gam;
  setTimeout(() => Game.LevelSelection?.unllev?.(), 1000);

  const LENGTH = 15;
  
  interface Input {
    name: string;
    key: string;
  }

  const inputSchema: Input[] = (window as any).inputs;
  const defaultInput = () => Array.from({ length: inputSchema.length }, () => false);
  let inputs: boolean[][] = $state(Array.from({ length: LENGTH }, defaultInput));

  const encodeInputs = () => {
    const bytes: number[] = [];
    let byte = 0;
    let bitIndex = 0;
    for (const input of inputs) {
      for (const checked of input) {
        if (checked) {
          byte |= 1 << bitIndex;
        }
        bitIndex++;
        if (bitIndex === 8) {
          bytes.push(byte)
          byte = 0;
          bitIndex = 0;
        }
      }
    }

    if (byte != 0) {
      bytes.push(byte);
    }

    return new Uint8Array(bytes);
  }

  const decodeBytes = (bytes: Uint8Array) => {
    const inputLength = inputSchema.length;
    const inputs: boolean[][] = [];
    let input: boolean[] = [];
    
    for (const byte of bytes) {
      for (let bitIndex = 0; bitIndex < 8; bitIndex++) {
        const checked = (byte & (1 << bitIndex)) == (1 << bitIndex);
        input.push(checked);
        if (input.length === inputLength) {
          inputs.push(input);
          input = [];
        }
      }
    }

    return inputs;
  }

  let rowOffset = $state(0);

  window.addEventListener("wheel", e => {
    rowOffset += Math.sign(e.deltaY);
    rowOffset = Math.max(0, rowOffset);
    if (inputs.length - LENGTH < rowOffset) {
      inputs.push(defaultInput());
    }
  });

  const playTas = () => {
    let index = 0;
    const Keyboard = Engine.Keyboard;
    if ('pla' in Game) {
      const player = Game.pla;
      player.inpjum.inp.newInteractionRequired = false;
      player.inpact.inp.newInteractionRequired = false;
    } else {
      const instance = Game.Player.instance;
      if ("controlJump" in instance) {
        instance.controlJump.newInteractionRequired = false;
      } else {
        instance.controls.controlAction.newInteractionRequired = false;
      }
    }

    const originalHasDown = Keyboard.hasDown;
    Keyboard.hasDown = (keyCode: string) => {
      if (!inputSchema.map(e => e.key).includes(keyCode)) return false;
      if (index === inputs.length) {
        Keyboard.hasDown = originalHasDown;
        return false;
      }
      let input = inputs[index];
      for (const [i, { key }] of inputSchema.entries()) {
        if (keyCode === key) {
          if (i === 0) {
            index++;
          }
          return input[i];
        }
      }
    }
  }

  const start = () => {
    const keyboard = (window as any).Engine.Keyboard;
    const og = keyboard.hasDown;
    keyboard.hasDown = (keyCode: string) => {
      if (keyCode != 'r') return false;
      keyboard.hasDown = og;
      return true;
    }
    setTimeout(() => playTas(), 50);
  }

  const copyCode = () => {
    const encoded = encodeInputs();
    const result = encoded.toBase64();
    try {
      navigator.clipboard.writeText(result);
    } catch {
      console.log(result);
      alert("failed to copy code to clipboard. it was logged to the console");
    }
  }

  const setCode = () => {
    const code = prompt("Enter inputs code");
    if (!code) return;
    const bytes = Uint8Array.fromBase64(code);
    inputs = decodeBytes(bytes);
  }

  let mouseDown = false;
  window.addEventListener("mousedown", () => mouseDown = true);
  window.addEventListener("mouseup", () => mouseDown = false);
</script>

<div style="position: fixed; background-color: white; border: 2px solid black; padding: 16px; top: 80px; user-select: none;">
  <button onclick={start}>start</button>
  <button onclick={copyCode}>copy code</button>
  <button onclick={setCode}>set code</button>
  <table>
    <thead>
      <tr>
        <td>#</td>
        {#each inputSchema as { name }}
          <td>{name}</td>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each { length: LENGTH } as _, i}
        {let input = $derived(inputs[i + rowOffset])}
        <tr>
          <td>
            <div>{i + rowOffset}</div>
          </td>
          {#each input as _, i}
            {const toggle = () => input[i] = !input[i]}
            <td>
              <input
                type="checkbox"
                onfocus={() => {}}
                onmouseover={() => {
                  if (!mouseDown) return;
                  toggle();
                }}
                onmousedown={toggle}
                onclick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                bind:checked={input[i]}
              >
            </td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
</div>
