<template>
  <div class="container">
    <h1>{{ msg }}</h1>
    <h3>Это приложение позволяет вам :</h3>

    <div class="row">
      <div class="col s12 m12 l4 xl4">
        <i class="large material-icons">face</i>
        <h5 class="center-align">Регистрация игроков на турниры</h5>
        <p class="left-align">Это упрощает игрокам регистрацию на различные турниры, организуемые в разных местах.</p>
      </div>
      <div class="col s12 m12 l4 xl4">
        <i class="large material-icons">format_list_numbered</i>
        <h5 class="center-align">Посмотреть рейтинги завершенных турниров</h5>
        <p class="left-align">Позволяет увидеть рейтинг игроков, участвовавших в различных турнирах.</p>
      </div>
      <div class="col s12 m12 l4 xl4">
        <i class="large material-icons">assignment_ind</i>
        <h5 class="center-align">Отслеживайте свои результаты</h5>
        <p class="left-align">Позволяет отслеживать все ваши личные результаты в различных турнирах, которые состоялись.</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HelloWorld',
  props: {
    msg: String
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
img{
  width : 200px;
  height : 200px;
}
h1,h3 {
  margin: 20px 0 40px;
}
ul {
  list-style-type: none;
  padding: 0;
}
li {
  display: inline-block;
  margin: 0 10px;
}
a {
  color: #42b983;
}
i{
  color : rgb(19, 204, 90);
}
</style>
