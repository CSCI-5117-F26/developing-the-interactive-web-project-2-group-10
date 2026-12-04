<script lang="ts">
	import { goto } from '$app/navigation';
	import { authClient } from '../../lib/auth.client';

    let session = authClient.useSession();

    $effect(() => {
        if ($session.data) {
            goto("/main");
        }
    })

    const signIn = async () => {
        const data = await authClient.signIn.social({
            provider: "google"
        })

        return data;
    }
</script>

<button type="submit" class="submit"
    onclick={async () => {
    await signIn();
    }}
> Sign In wth Google </button>
