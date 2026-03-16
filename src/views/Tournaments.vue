<template>
  <div class="home">
    <Navbar />
    <TournamentsList msg="Список турниров" />
  </div>
</template>

<script>
import Navbar from '@/components/Navbar.vue'
import TournamentsList from '@/components/TournamentsList.vue'

export default {
  name: 'Tournaments',
  components: {
    Navbar,
    TournamentsList
  }
}
</script>