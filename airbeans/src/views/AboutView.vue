<template>
    <section class="about__view">
        <div class="about__shader">
            <h1>About Us</h1>
            <div>
                <img src="../assets/icons/airbeans.svg" alt="">
                <h2>AirBeans</h2>
            </div>
            <article class="about__description">
                <p>We are a company where you don't have to walk into our store, but we deliver your coffee. How? Our
                    shop
                    is largely equipped with drones, which deliver your coffee in minutes faster than any human courier
                    could. Among lazy people, our shop received a five-star rating. If this statement was offensive to
                    you,
                    our incredibly fast service will still amaze you to receive at least four-star rating on our app!
                </p>
            </article>
            <div>
                <p>To the coffees</p>
                <a class="about-btn" href="/home"></a>
            </div>
        </div>
    </section>
</template>

<script>
export default {
    name: "AboutView",
}
</script>

<style scoped>
.about__view {
    min-height: 100vh;
    background: url('../assets/images/about-bg.png') no-repeat center center fixed;
    background-size: cover;
    position: relative;
}

.about__shader {
    position: fixed;
    background-color: rgba(0, 0, 0, 0.75);
    height: 100vh;
    width: 100%;
    padding: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.about__view h1 {
    font-size: 48px;
    color: var(--clr-heading);
    margin-bottom: 20px;
    font-weight: 400;
}

.about__view div {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 20px;
}

.about__view img {
    width: 100px;
    margin-bottom: 10px;
}

.about__view h2 {
    font-family: var(--font-alex-brush);
    font-size: 36px;
    color: var(--clr-heading);
}

.about__description {
    max-width: 600px;
    text-align: center;
    margin-bottom: 30px;
    background: 0 #63636369;
    padding: 20px;
    border-radius: 10px;
}

.about-btn {
    width: 61px;
    height: 61px;
    margin-top: 10px;
    border-radius: 50%;
    background-color: var(--clr-button-dark);

    background-image: url('../assets/icons/about-arrow-btn.svg');
    background-repeat: no-repeat;
    background-position: center;
    background-size: 50%;
}
</style>