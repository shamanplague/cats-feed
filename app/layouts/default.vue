<script setup>

</script>

<template>
    <div class="main-background"><slot /></div>
</template>

<style scoped lang="scss">
.main-background {
    padding: 20px;
    background-image: url('~/assets/clouds.png');
    background-position-x: center;
    min-height: 100vh;
    overflow-x: hidden;
}
</style>
