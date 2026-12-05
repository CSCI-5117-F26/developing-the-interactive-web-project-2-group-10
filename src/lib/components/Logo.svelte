<script>
    import { MapPin } from '@lucide/svelte';
</script>

<div class="logo">
    <div class="icon">
        <MapPin></MapPin>
    </div>
    <span>GopherGo</span>
</div>

<style>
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
</style>