<script setup lang="ts">
import type { PostItem } from '~/types';


const { getPosts, fetchPosts } = usePosts(10, 10)

const posts: Ref<PostItem[]> = await getPosts()

</script>

<template>
    <div v-if="posts.length" class="post-list">
        <template v-for="post in posts">
            <post-item :data="post"/>
        </template>
    </div>

    <div class="sticker-container">
        <img class="ball" src="~/assets/ball.png" alt="" height="70" width="70">
        <StickerCat />
    </div>

    <button class="btn btn-cats-more" @click.prevent="fetchPosts">Покажите ещё котов</button>
</template>

<style scoped lang="scss">

.btn-cats-more {
    display: block;
    margin: 0 auto;
}

.post-list {
    width: 80%;
    margin: 0 auto;
    margin-bottom: 20px;
}

.sticker-container {
    display: flex;
    position: fixed;
    top: 50%;
    transform: translateY(-50%);
    align-items: flex-end;
    left: 91%;
    transition: transform 2s;


    &:hover {
        transform: translate(-30%, -50%)
    }
}

.ball {
    height: 70px;
    width: 70px;
    animation: rotate 3s linear infinite;
}

@keyframes rotate {
  from {
    transform: rotate(360deg);
  }
}

.kek {
    position: absolute;
    left: 88%;
    top: 50%;
    transform: translateY(-50%);
}
</style>
