<script setup>
definePageMeta({
  layout: "landing",
});
</script>

<template>
  <SharedContainer>
    <SharedSectionhead>
      <template v-slot:title>Contact</template>
      <template v-slot:desc>I am here to help.</template>
    </SharedSectionhead>

    <div class="grid max-w-4xl gap-10 mx-auto mt-16 md:grid-cols-2">
      <div>
        <h2 class="text-2xl font-medium text-gray-800">
          Contact Nuxtship Creator
        </h2>
        <p class="mt-3 text-lg leading-relaxed text-slate-500">
          Have something to say? I am here to help. Fill up the form or send
          email.
        </p>
        <div class="mt-5">
          <div class="flex items-center mt-2 space-x-2 text-gray-600">
            <Icon class="w-4 h-4 text-gray-400" name="uil:map-marker" />
            <span>1010 Vienna, Austria</span>
          </div>
          <div class="flex items-center mt-2 space-x-2 text-gray-600">
            <Icon class="w-4 h-4 text-gray-400" name="uil:envelope" /><a
              href="mailto:jakobaichmayr@gmail.com"
              >jakobaichmayr@gmail.com</a
            >
          </div>
          <!-- <div class="flex items-center mt-2 space-x-2 text-gray-600">
            <Icon class="w-4 h-4 text-gray-400" name="uil:phone" /><a
              href="tel:+1 (234) 5678 999"
              >+1 (234) 5678 999</a
            >
          </div> -->
        </div>
      </div>
      <div>
        <ContactsForm />
      </div>
    </div>
  </SharedContainer>
</template>
