<script lang="ts">
	import { authClient } from '../lib/auth.client';
	import Logo from '../lib/components/Logo.svelte';

    let session = authClient.useSession();

    let user = $state("");
    $effect(() => {
        if ($session.data) {
            user = $session.data.user.name;
        } else {
            window.location.href = "/login"
        }
    })
</script>
<Logo></Logo>
this is main, hello {user}!

<li><a onclick={
    async () => {
        await authClient.signOut();
        window.location.href = "/";
    }}>Logout</a></li>

<style>
    :global(html) {
        background-color: white;
    }
</style>