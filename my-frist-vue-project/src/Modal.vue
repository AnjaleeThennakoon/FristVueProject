<script setup>
defineProps({
  show: {
    type: Boolean,
    default: false,
  },
});

defineEmits(["close"]);
</script>

<template>
  <Transition class="modal"></Transition>
  <div v-if="show" class="modal-mask" @click.self="$emit('close')">
    <div class="modal-container">

      <div>
        <slot>
          default body
        </slot>
      </div>

      <footer class="modal-footer fixed inset-0">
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
  top: 0;
  left: 0;
  z-index: 1000;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-container {
  background: white;
  width: min(500px, calc(100% - 2rem));
  padding: 1rem;
  border-radius: 10px;
}

.modal-footer {
  border-top: 1px solid #ddd;
  margin-top: 1rem;
  padding-top: 0.5rem;
  font-size: .8rem;
}

.modal-footer button {
  background: #ddd;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  cursor: pointer;
}

.modal-footer button:hover {
  background: #ccc;
}
.modal-enter-active {
  transition: opacity 0.3s ease;
}
.modal-enter-from , .modal-leave-to {
  opacity: 0;
}
.modal-enter-to,.modal-leave-from {
  opacity: 0;
}
</style>
