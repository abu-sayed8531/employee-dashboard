
<script setup>
import { ref, reactive, watch, defineProps, defineEmits } from 'vue';
import {message} from 'ant-design-vue';
import dayjs from 'dayjs';

const props = defineProps({
    open : Boolean,
    employee : Object,
    
});


const emit = defineEmits(['close', 'save', 'save-continue']);
const form = reactive({
    id : null,
    name : '',
    department : '',
    role : '',
    joiningDate : '',
    status : 'Active',
    performance : 50,
});
const resetForm = () => {
    Object.assign(form, {
        id : null,
        name : '',
        department : '',
        role : '',
        joiningDate : '',
        status : 'Active',
        performance : 50,
    })
}
watch(() => props.employee, (val) => {
    if(val){
        Object.assign(form, val);
    
    }
    else{

        resetForm();
    }
},
 {
    immediate : true,
 }
);


const validate = () =>{
    if(!form.name.trim()) return message.error('Name is required');
    if(!form.department.trim()) return message.error('Department is required');
    if(!form.role.trim()) return message.error('Role is required');
    if(!form.joiningDate) return message.error('Joining Date is required');
    if(dayjs(form.joiningDate).isAfter(dayjs())) return message.error('Joining Date cannot be in the future');
    return true;
}
const handleSave = () => {
    if(validate() !== true) return;
    emit('save', {...form});
    message.success('Employee saved successfully');
}

const handleSaveContinue = () => { 
    if(validate() !== true) return;
    emit('save-continue', {...form});
    message.success('Employee saved successfully, you can add another one');
     resetForm();

}
</script>
<template>
    <a-drawer
    :open ="open"
    title = "Employee Details"
    width = "400"
    @close = "emit('close')"
    >
    <a-form layout = "vertical">

        <a-form-item label="Name" required>
          <a-input v-model:value = "form.name" placeholder = 'Enter Name'/>
   
        </a-form-item>
        <a-form-item label="Department" required>
           <a-select v-model:value = "form.department" >
               <a-select-option value = "HR">HR</a-select-option>
               <a-select-option value = "Finance">Finance</a-select-option>
               <a-select-option value = "IT">Engineering</a-select-option>
           </a-select>
        </a-form-item>
        <a-form-item label = "Role" required>
            <a-input v-model:value="form.role" placeholder = "Role"/>
        </a-form-item>
        <a-form-item label="Joining Date" required>
            <a-date-picker 
            v-model:value= "form.joiningDate" 
            value-format="YYYY-MM-DD" 
            style="width:100%" />
        </a-form-item>
        <a-form-item label = "Performance" required>
            <a-input-number v-model:value="form.performance" 
            :min = "1"
            :max = "100"
            style="width: 100%;"
            placeholder = "Performance"/>
        </a-form-item>
        <a-form-item label = "Status" required>
            <a-select v-model:value = "form.status" placeholder = 'Select Status'>
                <a-select-option value = "Active">Active</a-select-option>
                <a-select-option value = "Archived">Archived</a-select-option>
            </a-select> 
        </a-form-item>
        <a-flex gap="middle">

            <a-button type ="primary" @click = "handleSave">save</a-button>
            <a-button @click = "handleSaveContinue" > Save & save-continue </a-button>
        </a-flex>

        
    </a-form>

    </a-drawer>
</template>

<style scoped>

</style>