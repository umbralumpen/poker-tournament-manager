<template>
  <div class="home">
    <Navbar />
    <NewTournament msg="Создать новый турнир" />
  </div>
</template>

<script>
import Navbar from '@/components/Navbar.vue'
import NewTournament from '@/components/NewTournament.vue'

export default {
  name: 'createTournament',
  components: {
    Navbar,
    NewTournament
  }
}
</script>
