<script setup lang="ts">
    import { type ServerStatus } from '@admine/shared/types/server';
    import { computed } from 'vue';

    interface Props {
        status : ServerStatus
        size: "xs" | "sm" | "md" | "lg" | "xl";
    }

    interface BadgeProps {
        icon: string;
        color: "error" | "neutral" | "primary" | "secondary" | "success" | "info" | "warning";
        label : string;
    }

    const props : Props = defineProps<Props>();
    const badgeProps = computed<BadgeProps>(() => {
        if (props.status === 'offline') {
            return {icon : "i-lucide-circle-check", color : 'error', label : 'Offline' }
        } else if (props.status === 'restarting') {
            return {icon : "i-lucide-refresh-cw", color : 'warning', label : 'Restarting' }
        } else if (props.status === 'starting') {
            return {icon : "i-lucide-circle-check", color : 'info', label: 'Starting' }
        } else if (props.status === 'online') {
            return {icon : "i-lucide-circle-check", color : 'success', label : 'Online' }
        } else {
            return {icon : "i-lucide-circle-check", color : 'neutral', label : 'Stopping' }
        }
    })
</script>

<template>
    <UBadge 
        :icon="badgeProps.icon" 
        :size="props.size" 
        :color="badgeProps.color" 
        variant="subtle"
    >{{badgeProps.label}}</UBadge>
</template>