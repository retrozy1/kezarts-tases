import { mount } from 'svelte'
import FrameGraph from '../src/TAS.svelte';

const element = document.createElement('div');
const child = document.body.appendChild(element);
mount(FrameGraph, {
  target: child,
});

