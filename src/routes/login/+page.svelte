<script lang="ts">
	import { goto } from '$app/navigation';
	import { authClient } from '../../lib/auth.client';
	import Logo from '../../lib/components/Logo.svelte';

    let session = authClient.useSession();

    $effect(() => {
        if ($session.data) {
            goto("/");
        }
    })

    const signIn = async () => {
        const data = await authClient.signIn.social({
            provider: "google"
        })

        return data;
    }
</script>

<div class="main px-5">
    <Logo></Logo>
    <div class="find">Find Your Way, Stay Indoors.</div>
    <div class="ask">
        <div>Ask where you want to go,</div>
        <div>Get the direction,</div>
        <div>Check in and save.</div>
    </div>
    <div class="bottom">
        <div class="goldy button column"
            onclick={async () => {
            await signIn();
            }}
        > Sign In </div>
    </div>
</div>

<style>
    :global(html) {
        background-color: #7A0019;
    }

    .main {
        background-color: #7A0019;
        color: #FFFFFF;
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        padding-top: 5vh;
    }

    .goldy {
        background-color: #FFDE7A;
        border: none;
        height: 46px;
        border-radius: 10px;
        align-content: center;
        color: black;
        font-weight: 500;
    }

    .bottom {
        text-align: center;
        margin-top: auto;
        padding-bottom: 24px;
    }

    .logo {
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: 24px;
        font-family:'Times New Roman', Times, serif;
        font-weight: bold;
        padding: 5px;
    }

    .icon {
        background-color: #FFDE7A;
        color: #7A0019;
        width: 40px;
        height: 40px;
        border-radius: 10px;
    }

    .find {
        padding: 5px;
        font-size: 22px;
        font-family:'Times New Roman', Times, serif;
        font-weight: bold;
        padding-top: 25px;
    }

    .ask {
        padding: 5px;
        padding-top: 15px;
        font-size: 14px;
        font-family:'Times New Roman', Times, serif;
        font-weight: bold;
        display: flex;
        flex-direction: column;
        gap: 15px;
    }
</style>