import { LightningElement, api } from 'lwc';
import uploadFileToCase from '@salesforce/apex/FileUploadController.uploadFileToCase';

export default class FileUploadWithValidation extends LightningElement {
    @api recordId; // Case Id
    fileData;
    message;
    messageClass;

    handleFileChange(event) {
        const file = event.target.files[0];
        if(file) {
            // Validate file type
            if(file.type !== 'application/pdf') {
                this.message = 'Only PDF files are allowed';
                this.messageClass = 'error';
                return;
            }

            // Validate file size (<5MB)
            if(file.size > 5 * 1024 * 1024) {
                this.message = 'File size cannot exceed 5MB';
                this.messageClass = 'error';
                return;
            }

            const reader = new FileReader();
            reader.onload = () => {
                const base64 = reader.result.split(',')[1];
                this.fileData = {
                    filename: file.name,
                    base64: base64
                };
                this.message = '';
            };
            reader.readAsDataURL(file);
        }
    }

    uploadFile() {
        if(!this.fileData) {
            this.message = 'Please select a valid file first';
            this.messageClass = 'error';
            return;
        }

        uploadFileToCase({ 
            caseId: this.recordId,
            fileName: this.fileData.filename,
            base64Data: this.fileData.base64
        })
        .then(() => {
            this.message = 'File uploaded successfully!';
            this.messageClass = 'success';
        })
        .catch(error => {
            this.message = 'Error: ' + error.body.message;
            this.messageClass = 'error';
        });
    }
}
