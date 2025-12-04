<template>
    <section class="signup__section">
        <img src="../assets/icons/airbeans.svg" alt="">
        <h1>AirBeans</h1>
        <form @submit.prevent="handleSubmit">
            <div class="input-wrapper">
                <img src="../assets/icons/user.svg" alt="" class="input-icon">
                <input type="text" id="username" placeholder="Username">
            </div>
            <div class="input-wrapper">
                <img src="../assets/icons/mail.svg" alt="" class="input-icon">
                <input type="email" id="email" placeholder="Email">
            </div>
            <div class="input-wrapper">
                <img src="../assets/icons/password.svg" alt="" class="input-icon">
                <input type="password" id="password" placeholder="Password">
            </div>
            <button type="submit">Sign Up</button>
        </form>
        <div class="existing-account">
            <p>You already have an account?</p>
            <a href="/login">Login here!</a>
        </div>
    </section>
</template>

<script>
export default {
    name: "SignUpView",
}
</script>

<style scoped>
.signup__section {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100vh;
    background-color: var(--clr-background);
    color: var(--clr-text);
}

.signup__section img {
    width: 100px;
    margin-bottom: 20px;
}

.signup__section h1 {
    font-family: var(--font-alex-brush);
    font-size: 48px;
    color: var(--clr-heading);
    margin-bottom: 48px;
}

.signup__section form {
    display: flex;
    flex-direction: column;
    width: 300px;
}

.input-wrapper {
    position: relative;
    margin-bottom: 15px;
}

.input-wrapper .input-icon {
    position: absolute;
    left: 0;
    top: 30%;
    transform: translateY(-50%);
    width: 20px;
    pointer-events: none;
}

.input-wrapper input {
    margin-bottom: 15px;
    width: 100%;
    padding: 10px 10px 10px 30px;
    border: none;
    outline: none;
    font-size: 16px;
    background: none;
    border-bottom: 1px solid var(--clr-primary);
    color: var(--clr-primary);
}

.signup__section form button {
    padding: 10px;
    background-color: var(--clr-button-light);
    color: white;
    border: none;
    border-radius: 5px;
    font-size: 16px;
    margin-top: 64px;
}

.signup__section .existing-account {
    text-align: center;
    margin-top: 20px;
}
</style>