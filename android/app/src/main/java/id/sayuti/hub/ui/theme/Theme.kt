package id.sayuti.hub.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.SideEffect
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalView
import androidx.core.view.WindowCompat
import id.sayuti.hub.data.ThemeMode

private val DarkColors = darkColorScheme(
    primary = Color(0xFF8B8DFF),
    onPrimary = Color(0xFF0B1020),
    primaryContainer = Color(0xFF262A5E),
    onPrimaryContainer = Color(0xFFE0E2FF),
    secondary = Color(0xFFB9A6FF),
    onSecondary = Color(0xFF1B1233),
    secondaryContainer = Color(0xFF33285C),
    onSecondaryContainer = Color(0xFFE9DDFF),
    tertiary = Color(0xFF67E8F9),
    onTertiary = Color(0xFF04222A),
    background = Color(0xFF070A12),
    onBackground = Color(0xFFEEF2F9),
    surface = Color(0xFF0F1524),
    onSurface = Color(0xFFEEF2F9),
    surfaceVariant = Color(0xFF182034),
    onSurfaceVariant = Color(0xFFA3B0C6),
    surfaceContainer = Color(0xFF111827),
    surfaceContainerHigh = Color(0xFF161F31),
    outline = Color(0xFF2C3752),
    outlineVariant = Color(0xFF1D2740),
    error = Color(0xFFFF6B81),
    onError = Color(0xFF2B0A10)
)

private val LightColors = lightColorScheme(
    primary = Color(0xFF5B5EF0),
    onPrimary = Color.White,
    primaryContainer = Color(0xFFE5E6FF),
    onPrimaryContainer = Color(0xFF1B1B4B),
    secondary = Color(0xFF7C3AED),
    onSecondary = Color.White,
    secondaryContainer = Color(0xFFF0E9FF),
    onSecondaryContainer = Color(0xFF2A1650),
    tertiary = Color(0xFF0E7490),
    onTertiary = Color.White,
    background = Color(0xFFF5F7FB),
    onBackground = Color(0xFF0B1220),
    surface = Color(0xFFFFFFFF),
    onSurface = Color(0xFF0B1220),
    surfaceVariant = Color(0xFFEEF1F8),
    onSurfaceVariant = Color(0xFF5B6B82),
    surfaceContainer = Color(0xFFF0F3FA),
    surfaceContainerHigh = Color(0xFFE9EDF6),
    outline = Color(0xFFD8DFEC),
    outlineVariant = Color(0xFFE7EBF4),
    error = Color(0xFFDC2626),
    onError = Color.White
)

@Composable
fun SayutiHubTheme(themeMode: ThemeMode, content: @Composable () -> Unit) {
    val dark = when (themeMode) {
        ThemeMode.DARK -> true
        ThemeMode.LIGHT -> false
        ThemeMode.SYSTEM -> isSystemInDarkTheme()
    }
    val view = LocalView.current
    if (!view.isInEditMode) {
        SideEffect {
            val window = (view.context as? android.app.Activity)?.window ?: return@SideEffect
            WindowCompat.getInsetsController(window, view).apply {
                isAppearanceLightStatusBars = !dark
                isAppearanceLightNavigationBars = !dark
            }
        }
    }
    MaterialTheme(
        colorScheme = if (dark) DarkColors else LightColors,
        content = content
    )
}
