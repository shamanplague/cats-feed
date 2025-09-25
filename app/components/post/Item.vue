<script setup lang="ts">

import type { PostItem } from '~/types';

const { data: post } = defineProps<{
    data: PostItem
}>()

</script>

<template>
    <div class="post">
        <div class="post__preview preview">
            <img class="preview__image" :src="post.img">
        </div>
        <div class="post__content-container">
            <h1 class="post__title">{{ post.title }}</h1>
            <div class="post__content">{{ post.body }}</div>
        </div>
    </div>
</template>

<style scoped lang="scss">
@use "sass:color";

.post {
    background-color: color.scale(white, $lightness: -3%);
    border: 4px solid color.scale(blue, $lightness: 60%);


    display: flex;
    gap: 15px;

    border-radius: 12px;
    margin-bottom: 15px;
    padding: 24px;
    width: 80%;
    margin-bottom: 15px;

    &:last-child {
        margin-bottom: 0;
    }

    &__preview {
        width: 30%;
    }

    &__title {
        font-size: 28px;
    }

    &__content {
        font-size: 16px;
    }

    .preview {
        // flex-grow: 1;
        min-width: 30%;
        &__image {
            width: 100%;
        }
    }
}
</style>
