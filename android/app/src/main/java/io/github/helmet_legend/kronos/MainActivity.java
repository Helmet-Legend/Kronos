package io.github.helmet_legend.kronos;

import android.Manifest;
import android.content.pm.PackageManager;
import android.os.Bundle;
import android.webkit.GeolocationPermissions;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;
import androidx.core.content.ContextCompat;
import com.getcapacitor.Bridge;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.BridgeWebChromeClient;

/**
 * Kronos ne demande que la position approximative (météo automatique, arrondie à 100 m environ).
 * Capacitor réclame par défaut position exacte + approximative pour la géolocalisation de la vue web, et sans
 * l'autorisation exacte il refuse la position avant Android 12. Ce client ne demande que ACCESS_COARSE_LOCATION.
 */
public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Créé ici, avant onStart : l'enregistrement du lanceur d'autorisation est encore permis.
        bridge.getWebView().setWebChromeClient(new CoarseLocationChromeClient(bridge));
    }

    static class CoarseLocationChromeClient extends BridgeWebChromeClient {

        private final Bridge bridge;
        private final ActivityResultLauncher<String> coarseLauncher;
        private String pendingOrigin;
        private GeolocationPermissions.Callback pendingCallback;

        CoarseLocationChromeClient(Bridge bridge) {
            super(bridge);
            this.bridge = bridge;
            this.coarseLauncher = bridge.registerForActivityResult(new ActivityResultContracts.RequestPermission(), (granted) -> {
                if (pendingCallback != null) pendingCallback.invoke(pendingOrigin, Boolean.TRUE.equals(granted), false);
                pendingCallback = null;
                pendingOrigin = null;
            });
        }

        @Override
        public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback callback) {
            if (ContextCompat.checkSelfPermission(bridge.getContext(), Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED) {
                callback.invoke(origin, true, false);
                return;
            }
            pendingOrigin = origin;
            pendingCallback = callback;
            coarseLauncher.launch(Manifest.permission.ACCESS_COARSE_LOCATION);
        }
    }
}
