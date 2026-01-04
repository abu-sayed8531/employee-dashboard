import {ref} from 'vue';
export function useEmployeeStorage(){
    const employees = ref([]);
    const loadEmployees = ()=>{
        const save = localStorage.getItem('employees');
        employees.value = save ? JSON.parse(save) : [];
    }
    const saveEmployees = () =>{
        localStorage.setItem('employees', JSON.stringify(employees.value));

    }
    
    const addEmployee = (newEmployee) =>{
        employees.value.push(newEmployee);
        saveEmployees();
    }
    const updateEmployee = (id, updateData) => {
        const index = employees.value.findIndex( (emp) => emp.id === id);
        if(index !== -1){
            employees.value[index] = { ...employees.value[index], ...updateData};
            saveEmployees();
        }
    }

    // soft delete
    const archiveEmployee = (id) => {
        const index = employees.value.findIndex( (emp) => emp.id === id);
        if(index !== -1){
            employees.value[index].status  = 'Archived';
            saveEmployees();
            
        }
    }
    return {
        employees,
        loadEmployees,
        addEmployee,
        updateEmployee,
        archiveEmployee,
        saveEmployees
    }
}