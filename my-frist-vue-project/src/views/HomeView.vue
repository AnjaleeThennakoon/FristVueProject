<script setup>
import Quiz from "@/components/Quiz.vue";

// import { ref, onMounted } from "vue";
// import TabbableTextarea  from "@/components/icons/TabbableTextarea.vue";
//
// let comment = ref('test value');
//
// setTimeout(()=>{
//   comment.value = 'it works !';
// },2000);
</script>

<template>
  <main>
    <Quiz :quiz="{ name: 'my Frist Quiz', questions: [] }"></Quiz>

<!--    <form>-->
<!--      <TabbableTextarea v-model="comment" style="width: 100%; height: 300px;" ></TabbableTextarea>-->
<!--    </form>-->
  </main>
</template>
