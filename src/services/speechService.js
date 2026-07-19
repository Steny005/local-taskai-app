import * as SpeechRecognition from 'expo-speech-recognition';
export async function requestPermission() {
    const { granted } = await SpeechRecognition.requestPermissionAsync();
    return granted;
}