import Assignment from "./Assignment.js";
import AssignmentTags from "./AssignmentTags.js";
import panel from "./panel.js";

export default {
    components: { Assignment, AssignmentTags,panel },

    template: `
        <panel v-show="assignments.length" class="w-60 " xmlns="http://www.w3.org/1999/html">
            <div class="flex justify-between items-start">
                <h2 class="font-bold mb-2">
                    {{ title }}
                    <span>({{ assignments.length }})</span>
                </h2>
                
                <button v-show="canToggle" @click="$emit('toggle')">+</button>
            </div>
            
            <assignment-tags
                v-model:currentTag="currentTag"
                :initial-tags="assignments.map(a => a.tag)"
            />

            <ul class="border border-gray-600 divide-y divide-gray-600 mt-6">
                <assignment
                    v-for="assignment in filteredAssignments"
                    :key="assignment.id"
                    :assignment="assignment"
                />
            </ul>
            <slot></slot>
            <templete v-slote:footer>
                my footer goes here 
            </template>
        </panel>
    `,

    props: {
        assignments: Array,
        title: String,
        canToggle: { type: Boolean, default: false },
    },

    data() {
        return {
            currentTag: 'all'
        };
    },

    computed: {
        filteredAssignments() {
            if (this.currentTag === 'all') {
                return this.assignments;
            }
            return this.assignments.filter(
                assignment => assignment.tag === this.currentTag
            );
        }
    }
};