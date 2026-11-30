export default {
    template: `
        <form @submit.prevent="add">
            <div class="border border-gray-600 text-black flex mt-4 bg-white">  
                <input 
                    v-model="newAssignment" 
                    placeholder="New assignment..." 
                    class="p-2 flex-1" 
                />
                <button type="submit" class="bg-white p-2 border-l hover:bg-gray-200 flex-shrink-0">Add</button>            </div>
        </form>
    `,
    data() {
        return {
            newAssignment: ''
        }
    },
    methods: {
        add() {
            if(this.newAssignment.trim() === '') return;
            this.$emit('add', this.newAssignment);
            this.newAssignment = '';
        }
    }
}