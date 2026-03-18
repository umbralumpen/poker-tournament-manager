<template>
<div>

<Navbar />

<div class="container">

<h3>Результаты турнира</h3>

<table class="striped centered">

<thead>
<tr>
<th>Место</th>
<th>Игрок</th>
</tr>
</thead>

<tbody>

<tr v-for="player in results" :key="player.nickName">

<td>

<span v-if="player.rank == 1">🏆</span>
<span v-else-if="player.rank == 2">🥈</span>
<span v-else-if="player.rank == 3">🥉</span>
<span v-else>{{ player.rank }}</span>

</td>

<td>{{ player.nickName }}</td>

</tr>

</tbody>

</table>

</div>

</div>
</template>

<script>
import Navbar from '@/components/Navbar.vue'
import axios from 'axios'

const BASE_URL = process.env.NODE_ENV === 'production'
  ? ''
  : 'http://localhost:5000';

export default {

name: 'TournamentResults',

components:{
Navbar
},

data(){
return{
results: [],
tournamentId: ''
}
},

methods:{

async getResults(){

const response = await axios.get(BASE_URL + '/api/tournament/' + this.tournamentId)

const tournament = response.data.res

let players = [
...tournament.eliminatedPlayers,
...tournament.playersRegistered.map(p => ({
nickName: p.nickName,
rank: 1
}))
]

players.sort((a,b)=> a.rank - b.rank)

this.results = players

}

},

mounted(){

this.tournamentId = this.$route.params.id
this.getResults()

}

}
</script>
