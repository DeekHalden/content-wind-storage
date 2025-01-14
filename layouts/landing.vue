<template>
  <div class="holy-grail">
    <LayoutNavbar class="holy-grail-header"></LayoutNavbar>
    <div class="holy-grail-content">
      <slot></slot>
    </div>
    <LayoutFooter class="holy-grail-footer"></LayoutFooter>
  </div>
</template>

<style>
/* implement holy grail layout */
.holy-grail {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.holy-grail-header {
  flex: 0 0 auto;
  width: 100%;
}

.holy-grail-content {
  flex: 1 1 auto;
}

.holy-grail-footer {
  flex: 0 0 auto;
}
</style>
