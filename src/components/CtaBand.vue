<template>
  <div class="wrap cta">
    <div class="band">
      <div>
        <h2>Ready to start?</h2>
        <p>Book a farm assessment and get practical next steps from our team.</p>
      </div>
      <RouterLink class="btn btn-lime" to="/contact">Contact NeG →</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.cta {
  margin-top: clamp(28px, 4vw, 48px);
}

.band {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: clamp(26px, 4vw, 44px);
  border-radius: 24px;
  background: var(--forest);
  color: #fff;
}

h2 {
  font-size: clamp(24px, 3vw, 34px);
}

p {
  margin-top: 8px;
  color: var(--forest-text);
}
</style>
