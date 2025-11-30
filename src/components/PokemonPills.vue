<template>
    <div>
        <Button>{{ type }}</Button>
    </div>
</template>

<script setup lang="ts">
import { Button } from "@/components/ui/button";
defineProps<{ type: string }>();
</script>

<style scoped>

</style>