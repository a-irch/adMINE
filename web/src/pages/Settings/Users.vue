<script setup lang="ts">
import { useUser } from '@/composables/useUser';
import type { PasswordModalData, User } from '@admine/shared/types/user';
import {  computed, onMounted, ref } from 'vue';

    const toast = useToast();
    const { getUsers, deleteUser, resetPassword, addUser, changeRole } = useUser(toast.add);
    const users = ref<User[]>([])

    const openModal = ref<boolean>(false);
    const modalDatas = ref<PasswordModalData>({
        user : "",
        password : "",
        type : 'reset'
    })

    const query = ref<string>("")

    const filteredUsers = computed(() => {
        return users.value?.filter((user) => {
            return user.username.search(new RegExp(query.value, 'i')) !== -1 || user.username.search(new RegExp(query.value, 'i')) !== -1
        }) ?? []
    })

    const closePasswordModal = () => {
        openModal.value = false;
        modalDatas.value = {user : "", password: "", type: 'reset'};
    }

    const refreshUserList = async () => {
        users.value = await getUsers();
    }

    const removeUser = async (id : number) => {
        await deleteUser(id);
        await refreshUserList();
    }

    const addNewUser = async (username : string, role : string) => {
        const response = await addUser(username, role);
        openModal.value = true;
        modalDatas.value = {user : username, password: response, type: 'newUser'}
        await refreshUserList();
    }

    const updateUserRole = async (username : string, role : string) => {
        await changeRole(username, role);
        await refreshUserList();
    }

    const resetPasswordUser = async (id : number, username: string) => {
        const response =  await resetPassword(id);
        openModal.value = true;
        modalDatas.value = {user : username, password: response, type: 'reset'}
        console.log(response)
        await refreshUserList();
    }

    onMounted(async () => {
        await refreshUserList();
    })
</script>

<template>
    <UPageCard
        title="Users"
        variant="naked"
        orientation="horizontal"
        class="mb-4"
    >   
        <NewUserFormModal :add-user="addNewUser"/>
    </UPageCard>
    <UPageCard
        variant="subtle"
    >
        <template #header>
            <UInput 
                v-model="query"
                icon="i-lucide-search"
                placeholder="Search users"
                autofocus
                class="w-[100%]"
            />
        </template>
        <UserList 
            :users="filteredUsers" 
            :delete-user="removeUser"
            :reset-password="resetPasswordUser"
            :update-user-role="updateUserRole"
        /> 
    </UPageCard>

    <PasswordModal 
        :modal-datas="modalDatas"
        :open-modal="openModal"
        :close-password-modal="closePasswordModal"
    />    
</template>