<script setup>
import {ref, onMounted , watch , computed} from 'vue';
import { useEmployeeStorage } from '../composables/useEmployeeStorage';
import EmployeeTable from '../components/EmployeeTable.vue';
import EmployeeCardView from '../components/EmployeeCardView.vue';
import EmployeeDrawer from '../components/EmployeeDrawer.vue';
import dayjs from 'dayjs';
import {TableOutlined, AppstoreOutlined} from '@ant-design/icons-vue';
import { Table } from 'ant-design-vue';
import { message } from 'ant-design-vue';
const { 
    employees,
    loadEmployees,
    addEmployee,
    updateEmployee,
    archiveEmployee,
    

} = useEmployeeStorage();
const drawerOpen = ref(false);
const editingEmployee = ref(null);
const selectedEmployee = ref(null);
const search = ref('');
const debouncedSearch = ref('');
const filterDepartment = ref(null);
const filterStatus = ref(null);
const filterJoinDate = ref([]);

const sort = ref(
    JSON.parse(
    localStorage.getItem('employeeTableSort')) ||
    {
        field : null,
        order : null
    }
);
const viewMode = ref('table'); 
const showArchived = ref(false);
onMounted(() => {
    loadEmployees();
});
const pageSize = ref(parseInt(localStorage.getItem('employeeTablePageSize') || 5));
//debounce search input
let timer;
watch(search, (newVal) =>{
    clearTimeout(timer);
  timer =   setTimeout(()=>{
        debouncedSearch.value = newVal;
    },2000)
})
const filteredEmployees = computed(() => {
   let data =  employees.value.filter((emp) => {
          const matchesSearch = debouncedSearch.value.trim() ? emp.name.toLowerCase().includes(debouncedSearch.value.toLowerCase()) ||
              emp.department.toLowerCase().includes(debouncedSearch.value.toLowerCase()) ||
              emp.status.toLowerCase().includes(debouncedSearch.value.toLowerCase()) : true;
          const matchesDepartment = filterDepartment.value ? emp.department === filterDepartment.value : true;
          const matchesStatus = filterStatus.value ? emp.status === filterStatus.value : true;    
          let matchDate =  true;
          
          if(filterJoinDate.value && filterJoinDate.value.length === 2){
                const startDate = dayjs(filterJoinDate.value[0],'YYYY-MM-DD');
                const endDate = dayjs(filterJoinDate.value[1],'YYYY-MM-DD').add(1,'day'); // include end date
                const joinDate = dayjs(emp.joiningDate,'YYYY-MM-DD');
                //console.log( dayjs(emp.joiningDate,'YYYY-MM-DD'), startDate, endDate);
                matchDate = joinDate.isAfter(startDate,'day') && joinDate.isBefore(endDate,'day');
          } 
          return matchesSearch && matchesDepartment && matchesStatus && matchDate;
        })
        const { field, order }  = sort.value; 
        if(field && order){
    
            data.sort((a,b) => { 
                 let valA = a[field];
                 let valB = b[field];
                 if( field === 'joiningDate'){
                  valA = dayjs(valA);  
                  valB = dayjs(valB); 
                 }
                 if( order === 'ascend') {
                    return valA > valB ? 1 : -1;
                 }
                 if ( order === 'descend') {
                    return valB > valA ? 1 : -1;
                 }
                 return 0; 
            })
             
        }
        if(!showArchived.value){
          data = data.filter(emp =>   emp.status.toLowerCase()  !== 'Archived'.toLowerCase());
        }
        return data;
})
const handleSave = (data)=>{
    if(data.id){ 
        updateEmployee(data.id, data);
    }
    else{
        data.id = Date.now();
        addEmployee(data);
    }
    drawerOpen.value = false;
}
const handleSaveContinue = (data) => {
if(data.id){
        updateEmployee(data.id, data);
    }
    else{
        data.id = Date.now();
        addEmployee(data);
    }

} 
const openAddDrawer = () =>{
    editingEmployee.value = null;
    drawerOpen.value = true;
}
const openEditDrawer = (emp) => { 
    
     editingEmployee.value = emp; 
    drawerOpen.value = true;
}
const handleEdit = (emp) => {
    

    editingEmployee.value = emp;
    drawerOpen.value = true;
}
const handleArchive = (employeeId) => {
    archiveEmployee(employeeId);
    message.success('Employee archived successfully');
}
const handleSortState = (pagination, filters, sorter) => {
    sort.value = {
        field : sorter.field,
        order : sorter.order,
    }
    localStorage.setItem('employeeTableSort', JSON.stringify({
        field : sorter.field,
        order : sorter.order, 
    }))
    pageSize.value = pagination.pageSize;
    localStorage.setItem('employeeTablePageSize', pageSize.value); 
} 
</script>
<template>
    
       <div style="">

           <div style="padding: 24px;">
              <h1>Employee Dashboard</h1>
                <p>Total Employees: {{ filteredEmployees.length }}</p>
                <a-button type="primary" @click = "openAddDrawer">Add Employee </a-button>
           </div>
           <div>
        <a-card class="mb-4" style="padding:16px;">

            <a-form layout="inline" gutter="16">
                <a-row :gutter="[16,16]" style="width:100%">
                  <a-col :xs="24" :sm="12" :md="8" :lg="6">
                  
                      <a-form-item>
                          <a-input v-model:value = "search"
                           placeholder="Search name , department, status">
                          </a-input>
                      </a-form-item>
                   </a-col>
                   <a-col :xs="24" :sm="12" :md="8" :lg="6">

                       <a-form-item>
                           <a-select v-model:value = "filterDepartment" 
                           placeholder="Select Department" 
                           style="width: 100%; text-align: left"  >
                               <a-select-option value="HR">HR</a-select-option>
                               <a-select-option value="Finance">Finance</a-select-option>
                               <a-select-option value="IT">Engineering</a-select-option>
                           </a-select>
                       </a-form-item>
                    </a-col> 
                    <a-col :xs="24" :sm="12" :md="8" :lg="6">

                        <a-form-item  >
                            <a-select v-model:value = "filterStatus" 
                            placeholder="Select Status" 
                            style="width:100%; text-align: left" 
                            >
                                <a-select-option value="Active">Active</a-select-option>
                                <a-select-option value="Archived">Archived</a-select-option>
                            </a-select>
                        </a-form-item> 
                    </a-col>   
                    <a-col :xs="24" :sm="12" :md="8" :lg="6">
                    
                        <a-form-item>
                          <a-range-picker 
                          v-model:value="filterJoinDate"
                          style="width:100%" />
        
                          
                        </a-form-item>
                    </a-col>    
                </a-row>

                
                     
            </a-form>
        </a-card>
        <a-card style="margin-top: 4px; margin-bottom: 4px; padding: 12px">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <!-- Active/Archived Toggle  -->
            <a-switch
            v-model:checked = "showArchived"
            checked-children = "Archived"
            un-checked-children = "Active"
            />
             <!-- views toggle -->
            
            <div>
                <a-button
                :type = "viewMode === 'table' ? 'primary' : 'default'"
                @click = "viewMode = 'table'"
                >
                   <TableOutlined />
                </a-button>
                <a-button
                :type = "viewMode === 'card' ? 'primary' : 'default'"
                @click = "viewMode = 'card'"
                style = "margin-left : 8px"
                >
                  <AppstoreOutlined />   
                </a-button>
            </div>

          </div>
        </a-card>
        </div>
           <a-empty
            v-if="filteredEmployees.length === 0"
            description="No employees found"
            />

           <EmployeeTable 
           v-if = "viewMode === 'table'"
           :employees = "filteredEmployees"
           :pageSize = "pageSize"
           @edit = "openEditDrawer"
           @archive = "handleArchive"
           @change = "handleSortState"
           />
           <EmployeeCardView
           v-if = "viewMode === 'card'"
            :employees = "filteredEmployees"
            @edit = "openEditDrawer"
            @archive = "handleArchive"
           /> 
           
          <EmployeeDrawer
           :open = "drawerOpen"
          :employee = "editingEmployee"
           @save = "handleSave"
          @save-continue = "handleSaveContinue"
          @close = "drawerOpen = false"
           />
       </div>     
</template>


<style scoped>

</style>