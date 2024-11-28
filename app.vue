<template>
  <NuxtLoadingIndicator />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyAaoFsRlFJlHCaSqjogHdtuECMEuLHNQ9A",
//   authDomain: "tetiana-kulikova-landing-page.firebaseapp.com",
//   projectId: "tetiana-kulikova-landing-page",
//   storageBucket: "tetiana-kulikova-landing-page.firebasestorage.app",
//   messagingSenderId: "883753471193",
//   appId: "1:883753471193:web:7c8fee725301055aab82c8",
//   measurementId: "G-SP04MHZ6YD",
// };

// Initialize Firebase
// const app = initializeApp(firebaseConfig);
// console.log(app);

import { useI18n } from "vue-i18n";

const i18n = useI18n();
const colorMode = useColorMode();
colorMode.preference = "light";

useHead({
  htmlAttrs: {
    lang: i18n.locale,
  },
});
</script>

<style>
/* @import "tailwindcss"; */
</style>
