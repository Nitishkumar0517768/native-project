import { View, Text, Button, Share } from "react-native"
import {CameraView, useCameraPermissions} from 'expo-camera'
import { useRef, useState } from "react";
import * as Clipboard from 'expo-clipboard'

export default function ScannerPage(){

    const [permission, requestPermission] = useCameraPermissions();
    const cameraRef = useRef(null);
    const [scanned, setScanned] = useState(false);
    const [result, setResult] = useState(null);
    const [text, setText] = useState("");

    if(!permission){
        return <View />;
    }

    if(!permission.granted){
        return(
            <View>
                <Text>Camera permission is required.</Text>
                <Button title="Grant Permission" onPress={requestPermission} />
            </View>

        )
    }

    const handleBarcodeScanned = ({type, data}) => {
        setScanned(true);
        setResult({type, data})
        setText(data);
    }

    const copyText = async() => {
        await Clipboard.setStringAsync(text);
        // setText("");
    }

    const shareData = async() => {

        if(!result?.data){
            return ;
        }

        await Share.share({message: result.data});
    }

    return(
        <View style={{flex: 1}}>
            <CameraView style={{flex: 1}} ref={cameraRef} facing="back" barcodeScannerSettings={{barcodeTypes: ["qr"]}} onBarcodeScanned={scanned ? undefined : handleBarcodeScanned} />
        
            {result && (
                <View>
                    <Text>Type: {result.type}</Text>
                    <Text>Data: {result.data}</Text>
                </View>
            )}

            {text && (
                <View>
                    <Button title="copy data" onPress={copyText} />
                    <Button title="Share data" onPress={shareData} />
                </View>
            )}

            {scanned && (
                <Button title="Scan Again" onPress={() => {
                    setResult(null);
                    setScanned(false);
                    setText("");
                }} />
            )}
        </View>
    )
}