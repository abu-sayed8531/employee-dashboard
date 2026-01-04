<script setup >
import { defineProps, defineEmits  } from 'vue';
import { Tag } from 'ant-design-vue';
 defineProps({
    employees : Array,
})
    const emit = defineEmits(['edit', 'archive']);
 </script>
<template>
    <a-row :gutter="[16,16]">
        <a-col
        v-for="emp in employees"
        :key = emp.id
        :xs="24" :sm="12" :md ="8" :lg="6" :xl="4" 
        >
        <a-card :title="emp.name">
            <p><strong>Department:</strong> {{ emp.department  }}</p>
            <p><strong>Role:</strong> {{ emp.role  }}</p>
            <p><strong>JoiningDate:</strong>  {{ emp.joiningDate  }}</p>
            <Tag :color="emp.status.toLowerCase()=='Archived'.toLowerCase()? 'red':'green'" style="margin-bottom: 10px;"> {{ emp.status }}</Tag>
            <p><strong>Performance:</strong></p>
            <a-progress  :percent="emp.performance" size="small" />

            <div style="margin-top: 10px;">
                <a-button
                type="link"
                @click ="emit('edit', emp)"
                >Edit</a-button>
                <a-button
                type="link"
                @click ="emit('archive', emp.id)"  
                >Archive</a-button> 
            </div>
        </a-card>

        </a-col>
    </a-row>
</template>


<style scoped>

</style>