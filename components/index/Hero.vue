<template>
  <main class="grid pt-16 pb-8 lg:grid-cols-3 place-items-center md:pt-8">
    <div class="hidden p-10 md:order-1 md:block">
      <img
        class="transition-transform transform rounded-full hover:scale-125"
        src="~/assets/img/hero.jpg"
        alt="Starship starts the engine"
        loading="eager"
        format="avif"
        width="512"
        height="512"
        preload
      />
    </div>

    <div class="lg:col-span-2">
      <h1 class="text-5xl font-bold lg:text-6xl xl:text-7xl lg:tracking-tight">
        {{ $t("index.hero.title") }}
      </h1>
      <p class="max-w-xl mt-4 text-lg text-slate-600">
        {{ $t("index.hero.description") }}
      </p>
      <div class="flex flex-col gap-3 mt-6 sm:flex-row">
        <SharedLink href="/knygy">{{
          $t("index.hero.button.text")
        }}</SharedLink>
        <SharedLink href="/idejy">{{
          $t("index.hero.button.text2")
        }}</SharedLink>
      </div>
    </div>
  </main>
</template>
