---
layout: page
title: Kitty
sidebar: false
markdownStyles: false
---

<script setup>
import { ref } from 'vue'
import { withBase } from 'vitepress'
import Gear from '@/components/Gear.vue'
import Collections from '@/components/Collections.vue'

const links = [
  { name: 'Twitter / X', icon: 'mdi-twitter', url: 'https://x.com/SloppierKitty7' },
  { name: 'Github', icon: 'mdi-github', url: 'https://github.com/SloppierKitty7' },
  { name: 'Youtube', icon: 'mdi-youtube', url: 'https://www.youtube.com/SloppierKitty7' },
  { name: 'Twitch', icon: 'mdi-twitch', url: 'https://www.twitch.tv/sloppierkitty7/' },
  { name: 'Steam', icon: 'mdi-steam', url: 'http://steamcommunity.com/profiles/76561198040979106/' },
  { name: 'Anilist', icon: 'mdi-television', url: 'https://anilist.co/user/sloppierkitty7/' },
  { name: 'Osu!', icon: 'mdi-circle-outline', url: 'https://osu.ppy.sh/users/8111813' },
  { name: 'My Figure Collection', icon: 'mdi-bookshelf', url: 'https://myfigurecollection.net/profile/SloppierKitty7' }
]

const links2 = [
  { name: 'Discord', icon: '/assets/icons/discord.svg', url: 'SloppierKitty7#0001' },
  { name: 'Battle-net', icon: '/assets/icons/battlenet.svg', url: 'Kitty#23825' },
  { name: 'Switch ID', icon: '/assets/icons/switch.svg', url: 'SW-1806-6395-2795' },
  { name: 'Epic Games', icon: '/assets/icons/epicgames.svg', url: 'SloppierKitty7' },
  { name: 'Arknights: Endfield', icon: '/assets/icons/arknights.png', cover: true, url: '6263578274' },
  { name: 'Zenless Zone Zero EU', icon: '/assets/icons/zzz.png', cover: true, url: '1500109651' },
  { name: 'Umamusume: Pretty Derby', icon: '/assets/icons/umamusume.png', cover: true, url: '556732092921' }
]

// Everything in links2 copies its url to the clipboard on click
const copied = ref(false)
const copiedText = ref('')
async function copy(value) {
  await navigator.clipboard.writeText(value)
  copiedText.value = value
  copied.value = true
}
</script>

<div class="profile">
  <div class="bg"></div>
  <v-container max-width="1785px">
    <br><br><br><br><br><br>
    <v-card>
      <v-container fluid>
        <v-row no-gutters align="center">
          <v-col cols="12" sm="12" md="4" lg="2">
            <v-img :src="withBase('/assets/Avatar.jpg')" width="100%"></v-img>
          </v-col>
          <v-col sm="12" md="7" lg="10" class="pl-2">
            <p class="text-display-medium">Kitty</p>
            <p class="text-headline-large">SloppierKitty7</p><br>
            <p class="text-headline-medium">I'm <b>Kitty</b>, a passionate Rhythm games enthusiast and hobbyist programmer who enjoys Vtubers and writing web applications. I have also enjoy colecting arcade machines, Breweriana, Fumos, Nendoroids.</p>
          </v-col>
        </v-row>
        <br>
        <v-list-item v-for="link in links" :key="link.name" :title="link.name">
          <template v-slot:prepend>
            <v-avatar color="pink-lighten-1">
              <v-icon color="white">{{ link.icon }}</v-icon>
            </v-avatar>
          </template>
          <template v-slot:append>
            <v-btn color="grey-lighten-1" icon="mdi-link" variant="text" :href="link.url" target="_blank"></v-btn>
          </template>
        </v-list-item>
        <v-list-item v-for="link in links2" :key="link.name" :title="link.name">
          <template v-slot:prepend>
            <v-avatar color="pink-lighten-1">
              <!-- cover: true fills the whole circle with a full-colour picture -->
              <v-img v-if="link.cover" :src="withBase(link.icon)" cover></v-img>
              <img v-else :src="withBase(link.icon)" alt="" width="25px">
            </v-avatar>
          </template>
          <template v-slot:append>
            <v-btn color="grey-lighten-1" icon="mdi-content-copy" variant="text" @click="copy(link.url)"></v-btn>
          </template>
        </v-list-item>
      </v-container>
    </v-card>
    <br><h1 class="text-headline-medium font-weight-light">Computer Setup / Gear</h1><br>
    <Gear />
    <br><h1 class="text-headline-medium font-weight-light">Collections</h1><br>
    <Collections />
  </v-container>
  <v-snackbar v-model="copied" timeout="2000" >Copied {{ copiedText }}</v-snackbar>
</div>
<!-- Keep the block above free of blank lines: a blank line ends the HTML block and Markdown would treat indented lines as code. -->

<style>
.d { font-size: 100% }
.profile { position: relative }
.bg {
  background: url(/assets/bg.jpg) no-repeat 50% fixed;
  background-size: cover;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 350px;
  z-index: 0;
}
</style>
