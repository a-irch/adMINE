<script setup lang="ts">
import { useAuth } from "@/composables/useAuth";
import type { FormSubmitEvent } from "@nuxt/ui";
import { computed, reactive, ref } from "vue";
import { useRouter, type Router } from "vue-router";
import * as z from "zod"

    const { changePassword } = useAuth();
    const router = useRouter();
    const error = ref<boolean>(false);
    const {username, tempPassword} = defineProps<{
        username : string,
        tempPassword? : string
    }>(); 

    const schema = z.object({
        username : z.string(""),
        oldPassword : z.string("Current password is required"),
        newPassword : z.string("New password is required"),
        repeatPassword : z.string("")
    })

    type Schema = z.output<typeof schema>;

    const state = reactive<Partial<Schema>>({
        username : username,
        oldPassword : tempPassword,
        newPassword : "",
        repeatPassword : ""
    })

    const onSubmit = async (event: FormSubmitEvent<Schema>) => {
        error.value = false;
        try {
            const success = await changePassword(event.data.username, event.data.oldPassword, event.data.newPassword);
            if (success && router) router.push("/") 

        } catch (e) { 
            error.value = true;
        }
    }

    const matchPassword = computed (() => {
        return state.newPassword !== state.repeatPassword;
    })
    const readonlyPassword = computed (() => {
        return tempPassword !== undefined
    })
</script>

<template>
    <UAlert 
        v-if="error"
        color="error"
        variant="subtle"
        title="Current password is not correct"
        icon="i-lucide-ban"
    />
    <UAlert 
        v-if="matchPassword"
        color="error"
        variant="subtle"
        title="Password didn't match !"
        icon="i-lucide-ban"
    />
    <UForm :schema="schema" :state="state" class="space-y-4" @submit="onSubmit">
        <UFormField label="Current Password" name="current-password">
            <UInput 
                v-model="state.oldPassword" 
                type="password" 
                :readonly="readonlyPassword"
            />
        </UFormField>

        <UFormField label="New Password" name="new-password">
            <UInput v-model="state.newPassword" type="password" :required="true"/>
        </UFormField>

        <UFormField label="Repeat Password" name="repeat-password">
            <UInput v-model="state.repeatPassword" type="password" :required="true"/>
        </UFormField>

        <UButton type="submit" :disabled="matchPassword">
            Change password
        </UButton>
    </UForm>
</template>