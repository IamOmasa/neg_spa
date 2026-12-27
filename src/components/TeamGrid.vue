<template>
  <ul class="team">
    <li v-for="person in team" :key="person.name">
      <img
        :src="publicPath(person.photo)"
        :alt="person.name"
        width="110"
        height="110"
        loading="lazy"
      />
      <h3>{{ person.name }}</h3>
      <p>{{ person.role }}</p>
      <a
        v-if="person.linkedin"
        :href="person.linkedin"
        target="_blank"
        rel="noopener"
        :aria-label="`${person.name} on LinkedIn`"
        >LinkedIn</a
      >
    </li>
  </ul>
</template>

<script setup>
import { team } from '@/data/team'
import { publicPath } from '@/services/images'
</script>

<style scoped>
.team {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 200px), 1fr));
  gap: 18px;
  margin: 0;
  padding: 0;
  list-style: none;
}

li {
  padding: 22px 18px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--card);
  text-align: center;
}

img {
  width: 110px;
  height: 110px;
  margin: 0 auto 12px;
  border-radius: 50%;
  background: var(--soft);
  object-fit: cover;
  object-position: center 25%;
}

h3 {
  font-size: 16px;
}

p {
  margin-top: 4px;
  color: var(--mute);
  font-size: 14px;
}

a {
  display: inline-block;
  margin-top: 6px;
  padding: 4px 8px;
  color: var(--accent);
  font-size: 14px;
  font-weight: 600;
}

@media (max-width: 480px) {
  .team {
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  li {
    padding: 18px 10px;
  }

  img {
    width: 88px;
    height: 88px;
  }
}
</style>
