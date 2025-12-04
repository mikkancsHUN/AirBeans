<template>
    <div class="VueApp">
        <router-view />
    </div>
</template>

<script>
export default {
    name: "App",
};
</script>

<style scoped>
.VueApp {
    background: var(--clr-backgorund);
    min-height: 100vh;
    width: 100%;
}
</style>
