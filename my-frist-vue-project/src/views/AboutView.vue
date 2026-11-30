<script setup >
import {useFlash} from "@/composables/useFlash.js";
let { flash } =useFlash();
</script>

<template>
  <div>
    <p>
      <button @click="flash ('it works on the about page  !')"> Click me </button>

    </p>
  </div>

</template>

