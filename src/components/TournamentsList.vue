<template>
    <div class="container">
        <h1>{{ msg }}</h1>
        <div class="row">
            <div class="col s12">
                <img src="../assets/poker-chips.png" class="responsive-img">
                <h5>Предстоящие турниры</h5>
                <p>Вот список турниров, в которых вы можете зарегистрироваться.</p>
                <table>
                    <thead>
                    <tr>
                        <th><i class="material-icons">person</i> Организатор</th>
                        <th><i class="material-icons prefix">access_time</i> Дата и время</th>
                        <th><i class="material-icons prefix">add_location</i> Место</th>
                        <th><i class="material-icons prefix">attach_money</i> Buy-in</th>
                        <th> Регистрация</th>
                    </tr>
                    </thead>

                    <tbody v-for="tournament in nextTournaments" :key="tournament.id">
                        <tr>
                            <td>{{ tournament.creator }}</td>
                            <td>{{ tournament.dateTime }}</td>
                            <td>{{ tournament.localization }}</td>
                            <td>{{ tournament.buyIn }}₽</td>
                            <td><router-link :to="{ name: 'tournament', params: { id: tournament.id } }">Подробности / Регистрация</router-link></td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div class="col s12">
                <img src="../assets/classment-tournoi.jpg" class="responsive-img">
                <h5>Турниры завершились</h5>
                <p>Здесь представлен список прошедших турниров. Нажмите на название турнира, чтобы посмотреть турнирную таблицу.</p>
                <table>
                    <tbody>
                        <tr v-for="tournament in finishedTournaments" :key="tournament.id">
                            <td>{{ tournament.creator }}</td>
                            <td>{{ tournament.dateTime }}</td>
                            <td>{{ tournament.localization }}</td>
                            <td>{{ tournament.buyIn }}₽</td>
                            <td>
                                <router-link :to="{ name: 'results', params: { id: tournament.id } }">
                                    Результаты
                                </router-link>
                            </td>
                        </tr>
                    </tbody>
                </table>

            </div>
        </div>
    </div>
</template>

<script>
import axios from 'axios';
import Swal from 'sweetalert2';
const BASE_URL = process.env.NODE_ENV === 'production'
  ? ''
  : 'http://localhost:5000';

export default {
    name: 'TournamentsList',
    props: {
        msg: String
    },
    data(){
        return {
            nextTournaments : [],
            finishedTournaments : []
        }
    },
    methods:{
        getNextTournaments() {
            axios.get(BASE_URL + '/api/tournaments').then((response)=>{
                this.nextTournaments = response.data.res
            })
        },
        getFinishedTournaments() {
            axios.get(BASE_URL + '/api/tournaments' + "/finished").then((response)=>{
                this.finishedTournaments = response.data.res
            })
        }

    },
    mounted(){
        this.getNextTournaments();
        this.getFinishedTournaments();
    }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
img{
    width : 200px;
    height : 200px;
}
table{
        margin-bottom: 5%;
}
</style>
