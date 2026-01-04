<script setup>
import {defineProps, defineEmits} from 'vue';
const props = defineProps({
    employees : {
        type : Array,
        required :true
    },
    pageSize : {
        type : Number,
        default : 5,
    }
});
   const emit =  defineEmits(['edit', 'archive','change']);
const columns = [
    {
        title : 'Name',
        dataIndex : 'name',
        sorter : true,
        field : 'name',
        className: 'col-name' 
    },
    {
        title : 'Department',
        dataIndex : 'department',
        sorter : true,
        field : 'department',
        className: 'col-name' 
    },
    
    {
         title : 'Role',
        dataIndex : 'role',
        className : 'col-name'
    }, 
    {
        title : 'Joining Date',
        dataIndex : 'joiningDate',
        sorter : true,
        field : 'joiningDate',
        className : 'col-name'
    },
    {
        title : 'Status',
        dataIndex : 'status',
        className : 'col-name'
    },
    {
        title : 'Performance',
        dataIndex : 'performance',
        className : 'col-name'
    },
    {
        title : 'Actions',
        key : 'actions',  
        className : 'col-name'  
    }
];
const handleSortChange = (pagination, filters, sorter) => {
    emit('change', pagination, filters, sorter);
};
</script>
<template>
    <a-table :columns="columns" :data-source="employees" row-key="id"
    :pagination ="{
        pageSize: pageSize,
        showSizeChanger : true,
        pageSizeOptions : [5,10,20],
        }" 
    :scroll="{y: 300}"
    bordered
    :size ="middle"
    @change = "handleSortChange"
    >
    <template #bodyCell = "{ column, record}">
        <template v-if="column.dataIndex=== 'performance'">
            <a-progress :percent="record.performance" size="small" />

        </template>
        <template v-if="column.key == 'actions'">
            <a-button type="link" @click="emit('edit', record)">
                Edit
            </a-button>
            <a-button :disabled ="record.status.toLowerCase() === 'Archived'.toLowerCase()" type ="link" danger @click = "emit('archive', record.id)">
                Archive
            </a-button>
        </template>

    </template>

    </a-table>
</template>


<style scoped>
.col-name{
    font-size: 6px;
    font-weight : 500;
}
:deep(.ant-table-thead > tr > th) {
  font-size: 13px;
  font-weight: 600;
}
:deep(.ant-table-tbody > tr > td) {
  padding: 5px 10px;
}


</style>