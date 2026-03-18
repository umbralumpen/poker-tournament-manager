<template>
  <div class="home">
    <Navbar />

    <h1>Подробности и регистрация</h1>
    <div class="row">
      <div class="col s12">
        <ul class="tabs">
          <li class="tab col s6"><a class="active" href="#details">ПОДРОБНОСТИ ТУРНИРА</a></li>
          <li class="tab col s6"><a href="#inscription">РЕГИСТРАЦИЯ</a></li>
        </ul>
      </div>
      <div id="details" class="col s12">
        <h2><span class="title">Организатор турнира : </span>{{ creator }}</h2>
        <h2><span class="title">Дата и время : </span>{{ dateTime }}</h2>
        <h2><span class="title">Место проведения турнира : </span>{{ localization }}</h2>
        <h2><span class="title">Максимальное количество игроков : </span>{{ playersMaximumNumber }}</h2>
        <h2><span class="title">Buy In : </span>{{ buyIn }} ₽</h2>
        <h2><span class="title">Rebuy : </span>{{ rebuy }}</h2>
        <h2><span class="title">Длительность уровня : </span>{{ levelDuration }} минут</h2>
        <h2><span class="title">Дополнительное описание : </span>{{ description }}</h2>
      </div>

      <div id="inscription" class="col s12">
        <a class="waves-effect waves-light btn green darken-2" v-if="!alreadyRegistered" @click="tournamentRegister(nickName)" style="margin-top : 20px;"><i class="material-icons left">person_add</i>Зарегистрируйтесь на турнир</a>
        <a class="waves-effect waves-light btn red darken-1" v-else @click="tournamentUnregister()" style="margin-top : 20px;"><i class="material-icons left">remove_circle</i>Отписаться</a>
        <h2 class="title">{{ numberPlayersRegistered }} Зарегистрированные игроки:</h2>
        <ul v-for="player in playersRegistered" :key="player.nickName">
          <li>{{ player.nickName }} <a class="btn-floating btn-small waves-effect waves-light red" @click="eliminatePlayer(player.nickName)" v-if="nickName == creator"><i class="material-icons">highlight_off</i></a></li>
        </ul>
        <hr>
        <h2 class="title">Рейтинг :</h2>
        <ul v-for="player in playersEliminated" :key="player.nickName">
          <li>{{ player.nickName }} — {{ player.rank }} место</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script>
import Navbar from '@/components/Navbar.vue'
import axios from 'axios'
import Swal from 'sweetalert2'
import constants from '../utils/constants'

const BASE_URL = process.env.NODE_ENV === 'production'
  ? ''
  : 'http://localhost:5000';

export default {
  name: 'Tournament',
  components: {
    Navbar
  },

  data() {
    return {
      nickName: '',
      tournamentId: '',
      creator: '',
      dateTime: '',
      localization: '',
      description: '',
      levelDuration: '',
      buyIn: '',
      rebuy: '',
      playersMaximumNumber: '',
      playersRegistered: [],
      playersEliminated: [],
      numberPlayersRegistered: 0,
      numberRemainingPlayers: 0,
      alreadyRegistered: false
    }
  },

  methods: {

    // загрузка данных турнира
    async getTournamentDetails() {
      try {

        const response = await axios.get(`${BASE_URL}/api/tournament/${this.tournamentId}`)

        const tournament = response.data.res

        if (!tournament) {
          console.error("Tournament not found")
          return
        }

        this.creator = tournament.creator
        this.dateTime = tournament.dateTime
        this.localization = tournament.localization
        this.description = tournament.description
        this.levelDuration = tournament.levelDuration
        this.buyIn = tournament.buyIn
        this.rebuy = tournament.rebuy
        this.playersMaximumNumber = tournament.maxPlayers

        this.playersRegistered = tournament.playersRegistered || []
        this.playersEliminated = tournament.eliminatedPlayers || []

        this.numberPlayersRegistered = this.playersRegistered.length
        this.numberRemainingPlayers = this.playersRegistered.length

      } catch (error) {
        console.error(error)
      }
    },

    // регистрация игрока
    async tournamentRegister() {
      try {
        await axios.put(BASE_URL + '/api/tournament', {
          [constants.USERS_NICK_NAME]: this.nickName,
          [constants.TOURNAMENT_ID]: String(this.tournamentId) // обязательно строкой, если validateString проверяет
        });

        await this.getTournamentDetails();
        this.alreadyRegistered = true;

        Swal.fire({
          title: 'Succes',
          text: 'Вы зарегистрированы',
          icon: 'success',
          confirmButtonText: 'OK'
        });

      } catch (error) {
        console.error((error.response && error.response.data) || error);
      }
    },

    // отмена регистрации
    async tournamentUnregister() {
      try {

        await axios.put(`${BASE_URL}/api/tournament/${this.tournamentId}/${this.nickName}`, {
          tournamentId: this.tournamentId
        })

        await this.getTournamentDetails()

        this.alreadyRegistered = false

        Swal.fire({
          title: 'Succes',
          text: 'Вы отменили регистрацию',
          icon: 'success',
          confirmButtonText: 'OK'
        })

      } catch (error) {
        console.error(error)
      }
    },

    // проверка регистрации пользователя
    checkUserRegistration() {

      const user = this.playersRegistered.find(
        player => player.nickName === this.nickName
      )

      this.alreadyRegistered = !!user
    },

    // исключение игрока
    async eliminatePlayer(nickName) {

      const rank = this.numberRemainingPlayers

      try {

        await axios.patch(`${BASE_URL}/api/tournament/${this.tournamentId}/${nickName}`, {
          rank: rank
        })

        this.numberRemainingPlayers--

      } catch (error) {
        console.error(error)
      }
    }
  },

  async mounted() {


    this.tournamentId = this.$route.params.id

    const options = { duration: 400 }
    const el = document.querySelector('.tabs')
    if (el) {
      M.Tabs.init(el, options)
    }

    // получаем текущего пользователя
    const token = localStorage.getItem('token')

    if (token) {

      try {

        const response = await axios.get(BASE_URL + '/api/user', {
          headers: {
            Authorization: 'Bearer ' + token
          }
        })

        this.nickName = response.data.nickName

      } catch (error) {
        console.error(error)
      }
    }

    // загружаем турнир
    await this.getTournamentDetails()

    // проверяем регистрацию
    this.checkUserRegistration()
  }
}
</script>

<style scoped>
h2{
    font-size: 18px;
}
.title{
  color: #42970a;
  font-style: oblique;
  font-weight: bold;
}
.btn-floating{
  margin-left: 50px;
}
hr{
  width : 40%;
  margin-left : auto;
  border : 1px solid #42970a;
}

</style>