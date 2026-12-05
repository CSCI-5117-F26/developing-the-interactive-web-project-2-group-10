<script lang="ts">
	import { authClient } from '../../lib/auth.client';

    let session = authClient.useSession();

    let user = $state("");
    $effect(() => {
        if ($session.data) {
            user = $session.data.user.name;
        }
    })
</script>
this is main, hello {user}!

<li><a onclick={
    async () => {
        await authClient.signOut();
        window.location.href = "/";
    }}>Logout</a></li>