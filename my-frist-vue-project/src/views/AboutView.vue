<script setup >
import {useFlash} from "@/composables/useFlash.js";
import { useCounterStore } from "@/stores/CounterStore.js";

const counter = useCounterStore();
const { flash } = useFlash();
</script>

<template>
  <div>
    <p>
      <button @click="flash ('it works on the about page  !')"> Click me </button>
      <div>
        About Page.The current count is  {{ counter.count }}
      </div>
    </p>
  </div>

</template>
