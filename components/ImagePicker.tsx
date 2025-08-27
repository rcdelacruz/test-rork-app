import { Platform, Alert } from 'react-native';

interface ImagePickerResult {
  canceled: boolean;
  assets?: {
    uri: string;
    width: number;
    height: number;
  }[];
}

interface ImagePickerOptions {
  mediaTypes?: 'Images' | 'Videos' | 'All';
  allowsEditing?: boolean;
  aspect?: [number, number];
  quality?: number;
}

export const requestMediaLibraryPermissionsAsync = async () => {
  if (Platform.OS === 'web') {
    return { status: 'granted' };
  }
  // For native platforms, you would need expo-image-picker
  return { status: 'granted' };
};

export const requestCameraPermissionsAsync = async () => {
  if (Platform.OS === 'web') {
    return { status: 'granted' };
  }
  // For native platforms, you would need expo-image-picker
  return { status: 'granted' };
};

export const launchImageLibraryAsync = async (options?: ImagePickerOptions): Promise<ImagePickerResult> => {
  if (Platform.OS === 'web') {
    return new Promise((resolve) => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.onchange = (event: any) => {
        const file = event.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (e) => {
            resolve({
              canceled: false,
              assets: [{
                uri: e.target?.result as string,
                width: 300,
                height: 300,
              }]
            });
          };
          reader.readAsDataURL(file);
        } else {
          resolve({ canceled: true });
        }
      };
      input.click();
    });
  }
  
  // For native platforms, you would need expo-image-picker
  Alert.alert('Not supported', 'Image picker not available on this platform');
  return { canceled: true };
};

export const launchCameraAsync = async (options?: ImagePickerOptions): Promise<ImagePickerResult> => {
  if (Platform.OS === 'web') {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      const video = document.createElement('video');
      video.srcObject = stream;
      video.play();
      
      // For demo purposes, we'll just return a placeholder
      // In a real app, you'd capture from the video stream
      setTimeout(() => {
        stream.getTracks().forEach(track => track.stop());
      }, 100);
      
      return {
        canceled: false,
        assets: [{
          uri: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=300&fit=crop',
          width: 300,
          height: 300,
        }]
      };
    } catch {
      Alert.alert('Camera Error', 'Could not access camera');
      return { canceled: true };
    }
  }
  
  // For native platforms, you would need expo-image-picker
  Alert.alert('Not supported', 'Camera not available on this platform');
  return { canceled: true };
};