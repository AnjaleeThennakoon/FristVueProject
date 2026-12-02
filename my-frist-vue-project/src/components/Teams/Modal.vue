<script setup>
defineProps({
  show: {
    type: Boolean
  }
})

defineEmits(['close'])
</script>

<template>
  <div v-if="show" class="modal-mask">
    <div class="modal-container">

      <header>
        <slot name="header">
          default header
        </slot>
      </header>

      <div>
        <slot>
          default body
        </slot>
      </div>

      <footer class="modal-footer">
        <slot name="footer">
          <button @click="$emit('close')">
            Close
          </button>
        </slot>
      </footer>

    </div>
  </div>
</template>

<style>
.modal-mask {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, .4);
  display: grid;
  place-items: center;
  color: black;
}

.modal-container {
  background: white;
  color: black;
  padding: 1rem;
  width: 80vw;
  max-width: 500px;
  border-radius: 7px;
}

.modal-footer {
  border-top: 1px solid #ddd;
  margin-top: 1rem;
  padding-top: 0.5rem;
  font-size: .8rem;
}

.modal-footer button {
  background: #ddd;
  padding: .25rem .75rem;
  border-radius: 20px;
  border: none;
  cursor: pointer;
}

.modal-footer button:hover {
  background: #ccc;
}
</style>
