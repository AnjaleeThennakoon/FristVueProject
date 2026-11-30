export default {
    template: `
        <div>
            <button
                @click="$emit('update:currentTag', tag)"
                v-for="tag in tags"
                :key="tag"
                class="border rounded px-1 py-px text-xs mr-1"
                :class="{ 'border-blue-500 text-blue-500': tag === currentTag }"
            >
                {{ tag }}
            </button>
        </div>
    `,

    props: {
        initialTags: Array,
        currentTag: String
    },

    // data() {
    //     return {
    //         currentTag: 'all'
    //     }
    // },

    computed: {
        tags() {
            return [
                'all',
                ...new Set(this.initialTags)
            ];
        }
    }
}