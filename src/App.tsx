import React, { useState, useRef } from 'react';
import { FileText, Image, Upload, Languages, Download, Loader2, FileImage, Check, ArrowRight, ArrowLeft } from 'lucide-react';

interface UploadedFile {
  file: File;
  preview?: string;
  type: 'pdf' | 'image';
}

type TranslationMode = 'pdf' | 'image' | null;

function App() {
  const [translationMode, setTranslationMode] = useState<TranslationMode>(null);
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [sourceLanguage, setSourceLanguage] = useState('auto');
  const [targetLanguages, setTargetLanguages] = useState<string[]>(['en']);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processStep, setProcessStep] = useState(0);
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const languages = [
    { code: 'auto', name: 'Otomatik Algıla', flag: '🌐' },
    { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'it', name: 'Italiano', flag: '🇮🇹' },
    { code: 'pt', name: 'Português', flag: '🇵🇹' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
    { code: 'ko', name: '한국어', flag: '🇰🇷' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' },
    { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
    { code: 'bn', name: 'বাংলা', flag: '🇧🇩' },
    { code: 'ur', name: 'اردو', flag: '🇵🇰' },
    { code: 'fa', name: 'فارسی', flag: '🇮🇷' },
    { code: 'he', name: 'עברית', flag: '🇮🇱' },
    { code: 'th', name: 'ไทย', flag: '🇹🇭' },
    { code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳' },
    { code: 'id', name: 'Bahasa Indonesia', flag: '🇮🇩' },
    { code: 'ms', name: 'Bahasa Melayu', flag: '🇲🇾' },
    { code: 'tl', name: 'Filipino', flag: '🇵🇭' },
    { code: 'nl', name: 'Nederlands', flag: '🇳🇱' },
    { code: 'sv', name: 'Svenska', flag: '🇸🇪' },
    { code: 'no', name: 'Norsk', flag: '🇳🇴' },
    { code: 'da', name: 'Dansk', flag: '🇩🇰' },
    { code: 'fi', name: 'Suomi', flag: '🇫🇮' },
    { code: 'pl', name: 'Polski', flag: '🇵🇱' },
    { code: 'cs', name: 'Čeština', flag: '🇨🇿' },
    { code: 'sk', name: 'Slovenčina', flag: '🇸🇰' },
    { code: 'hu', name: 'Magyar', flag: '🇭🇺' },
    { code: 'ro', name: 'Română', flag: '🇷🇴' },
    { code: 'bg', name: 'Български', flag: '🇧🇬' },
    { code: 'hr', name: 'Hrvatski', flag: '🇭🇷' },
    { code: 'sr', name: 'Српски', flag: '🇷🇸' },
    { code: 'sl', name: 'Slovenščina', flag: '🇸🇮' },
    { code: 'mk', name: 'Македонски', flag: '🇲🇰' },
    { code: 'sq', name: 'Shqip', flag: '🇦🇱' },
    { code: 'el', name: 'Ελληνικά', flag: '🇬🇷' },
    { code: 'uk', name: 'Українська', flag: '🇺🇦' },
    { code: 'be', name: 'Беларуская', flag: '🇧🇾' },
    { code: 'lt', name: 'Lietuvių', flag: '🇱🇹' },
    { code: 'lv', name: 'Latviešu', flag: '🇱🇻' },
    { code: 'et', name: 'Eesti', flag: '🇪🇪' },
    { code: 'is', name: 'Íslenska', flag: '🇮🇸' },
    { code: 'ga', name: 'Gaeilge', flag: '🇮🇪' },
    { code: 'cy', name: 'Cymraeg', flag: '🏴󠁧󠁢󠁷󠁬󠁳󠁿' },
    { code: 'mt', name: 'Malti', flag: '🇲🇹' },
    { code: 'eu', name: 'Euskera', flag: '🏴󠁥󠁳󠁰󠁶󠁿' },
    { code: 'ca', name: 'Català', flag: '🏴󠁥󠁳󠁣󠁴󠁿' },
    { code: 'gl', name: 'Galego', flag: '🏴󠁥󠁳󠁧󠁡󠁿' },
    { code: 'sw', name: 'Kiswahili', flag: '🇰🇪' },
    { code: 'am', name: 'አማርኛ', flag: '🇪🇹' },
    { code: 'yo', name: 'Yorùbá', flag: '🇳🇬' },
    { code: 'ig', name: 'Igbo', flag: '🇳🇬' },
    { code: 'ha', name: 'Hausa', flag: '🇳🇬' },
    { code: 'zu', name: 'isiZulu', flag: '🇿🇦' },
    { code: 'af', name: 'Afrikaans', flag: '🇿🇦' },
    { code: 'xh', name: 'isiXhosa', flag: '🇿🇦' },
    { code: 'mg', name: 'Malagasy', flag: '🇲🇬' },
    { code: 'ny', name: 'Chichewa', flag: '🇲🇼' },
    { code: 'sn', name: 'Shona', flag: '🇿🇼' },
    { code: 'st', name: 'Sesotho', flag: '🇱🇸' },
    { code: 'tn', name: 'Setswana', flag: '🇧🇼' },
    { code: 'ts', name: 'Xitsonga', flag: '🇿🇦' },
    { code: 've', name: 'Tshivenda', flag: '🇿🇦' },
    { code: 'ss', name: 'SiSwati', flag: '🇸🇿' },
    { code: 'nr', name: 'isiNdebele', flag: '🇿🇦' }
  ];

  const processSteps = [
    { id: 1, name: 'Dosya Yükleniyor', icon: Upload },
    { id: 2, name: translationMode === 'pdf' ? 'Metin Çıkarılıyor' : 'OCR İşleniyor', icon: FileText },
    { id: 3, name: 'Çeviri Yapılıyor', icon: Languages },
    { id: 4, name: 'Dosya Hazırlanıyor', icon: Download },
  ];

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(false);
    const files = Array.from(e.dataTransfer.files);
    handleFileSelection(files);
  };

  const handleFileSelection = (files: File[]) => {
    const file = files[0];
    if (!file) return;

    const isImage = file.type.startsWith('image/');
    const isPDF = file.type === 'application/pdf';

    // Check if file type matches selected mode
    if (translationMode === 'pdf' && !isPDF) {
      alert('Lütfen PDF dosyası seçin.');
      return;
    }
    
    if (translationMode === 'image' && !isImage) {
      alert('Lütfen görsel dosyası seçin.');
      return;
    }

    const fileData: UploadedFile = {
      file,
      type: isPDF ? 'pdf' : 'image'
    };

    if (isImage) {
      const reader = new FileReader();
      reader.onload = (e) => {
        fileData.preview = e.target?.result as string;
        setUploadedFile(fileData);
      };
      reader.readAsDataURL(file);
    } else {
      setUploadedFile(fileData);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    handleFileSelection(files);
  };

  const handleTargetLanguageToggle = (langCode: string) => {
    setTargetLanguages(prev => 
      prev.includes(langCode) 
        ? prev.filter(code => code !== langCode)
        : [...prev, langCode]
    );
  };

  const startTranslation = async () => {
    setIsProcessing(true);
    setProcessStep(0);

    for (let i = 0; i < processSteps.length; i++) {
      setProcessStep(i);
      await new Promise(resolve => setTimeout(resolve, 1500));
    }

    setIsProcessing(false);
    setProcessStep(processSteps.length);
  };

  const resetApp = () => {
    setTranslationMode(null);
    setUploadedFile(null);
    setIsProcessing(false);
    setProcessStep(0);
    setTargetLanguages(['en']);
    setSourceLanguage('auto');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const goBack = () => {
    if (uploadedFile) {
      setUploadedFile(null);
      setIsProcessing(false);
      setProcessStep(0);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } else {
      setTranslationMode(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              {(translationMode || uploadedFile) && (
                <button
                  onClick={goBack}
                  className="w-10 h-10 bg-slate-100 hover:bg-slate-200 rounded-lg flex items-center justify-center transition-colors mr-2"
                >
                  <ArrowLeft className="w-5 h-5 text-slate-600" />
                </button>
              )}
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <Languages className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">TranslatePro</h1>
                <p className="text-sm text-slate-500">
                  {translationMode === 'pdf' ? 'PDF Çevirici' : 
                   translationMode === 'image' ? 'Görsel Çevirici' : 
                   'PDF & Görsel Çevirici'}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2 text-sm text-slate-600">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span>AI Powered</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!translationMode ? (
          /* Mode Selection */
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                Çeviri Türünü Seçin
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                PDF belgelerinizi veya görsellerinizi profesyonel kalitede çevirin. 
                Hangi tür dosya ile çalışmak istiyorsunuz?
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* PDF Translation Option */}
              <div
                onClick={() => setTranslationMode('pdf')}
                className="group bg-white p-8 rounded-xl shadow-sm border-2 border-slate-200 hover:border-red-300 hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-[1.02]"
              >
                <div className="text-center">
                  <div className="w-20 h-20 bg-red-100 group-hover:bg-red-200 rounded-full flex items-center justify-center mx-auto mb-6 transition-colors">
                    <FileText className="w-10 h-10 text-red-600" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">PDF Çevirici</h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    PDF belgelerinizdeki metinleri otomatik algılayıp çeviriyor. 
                    Orijinal formatı ve düzeni korunarak yeni PDF oluşturuluyor.
                  </p>
                  
                  <div className="space-y-3 text-sm text-slate-500 mb-6">
                    <div className="flex items-center justify-center space-x-2">
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>Metin tabanlı PDF'ler</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>Format korunması</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>Çoklu sayfa desteği</span>
                    </div>
                  </div>
                  
                  <div className="bg-red-50 group-hover:bg-red-100 text-red-700 px-4 py-2 rounded-lg font-medium transition-colors">
                    PDF Çevirisini Seç
                  </div>
                </div>
              </div>

              {/* Image Translation Option */}
              <div
                onClick={() => setTranslationMode('image')}
                className="group bg-white p-8 rounded-xl shadow-sm border-2 border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-[1.02]"
              >
                <div className="text-center">
                  <div className="w-20 h-20 bg-blue-100 group-hover:bg-blue-200 rounded-full flex items-center justify-center mx-auto mb-6 transition-colors">
                    <FileImage className="w-10 h-10 text-blue-600" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Görsel Çevirici</h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    Görsellerdeki yazıları OCR ile okuyup çeviriyor. 
                    Çevrilen metni orijinal tasarıma uygun şekilde yerleştiriyor.
                  </p>
                  
                  <div className="space-y-3 text-sm text-slate-500 mb-6">
                    <div className="flex items-center justify-center space-x-2">
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>OCR metin tanıma</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>Tasarım korunması</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>Tüm görsel formatları</span>
                    </div>
                  </div>
                  
                  <div className="bg-blue-50 group-hover:bg-blue-100 text-blue-700 px-4 py-2 rounded-lg font-medium transition-colors">
                    Görsel Çevirisini Seç
                  </div>
                </div>
              </div>
            </div>

            {/* Features Overview */}
            <div className="mt-16 bg-white p-8 rounded-xl shadow-sm border border-slate-200">
              <h3 className="text-xl font-semibold text-slate-900 mb-6 text-center">
                Tüm Çeviri Türlerinde
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <Languages className="w-6 h-6 text-emerald-600" />
                  </div>
                  <h4 className="font-semibold text-slate-900 mb-2">50+ Dil Desteği</h4>
                  <p className="text-slate-600 text-sm">Dünya genelinde kullanılan tüm popüler dillere çeviri</p>
                </div>
                
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <Check className="w-6 h-6 text-blue-600" />
                  </div>
                  <h4 className="font-semibold text-slate-900 mb-2">Yüksek Kalite</h4>
                  <p className="text-slate-600 text-sm">AI destekli profesyonel çeviri kalitesi</p>
                </div>
                
                <div className="text-center">
                  <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <Download className="w-6 h-6 text-indigo-600" />
                  </div>
                  <h4 className="font-semibold text-slate-900 mb-2">Anında İndirme</h4>
                  <p className="text-slate-600 text-sm">Çeviri tamamlandığında hemen indirebilirsiniz</p>
                </div>
              </div>
            </div>
          </div>
        ) : !uploadedFile ? (
          /* Upload Section */
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                {translationMode === 'pdf' ? 'PDF Dosyanızı Yükleyin' : 'Görsel Dosyanızı Yükleyin'}
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                {translationMode === 'pdf' 
                  ? 'PDF belgenizdeki metinleri otomatik algılayıp seçtiğiniz dillere çevireceğiz.'
                  : 'Görselinizdeki yazıları OCR ile okuyup seçtiğiniz dillere çevireceğiz.'
                }
              </p>
            </div>

            <div
              className={`
                relative border-2 border-dashed rounded-xl p-8 transition-all duration-300 cursor-pointer
                ${isDragActive 
                  ? `${translationMode === 'pdf' ? 'border-red-500 bg-red-50' : 'border-blue-500 bg-blue-50'} scale-[1.02]` 
                  : `border-slate-300 bg-white hover:${translationMode === 'pdf' ? 'border-red-400 bg-red-50' : 'border-blue-400 bg-blue-50'}`
                }
              `}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept={translationMode === 'pdf' ? '.pdf' : 'image/*'}
                onChange={handleFileInput}
                className="hidden"
              />
              
              <div className="text-center">
                <div className="flex justify-center mb-6">
                  <div className={`w-20 h-20 ${translationMode === 'pdf' ? 'bg-red-100' : 'bg-blue-100'} rounded-full flex items-center justify-center`}>
                    {translationMode === 'pdf' ? (
                      <FileText className="w-10 h-10 text-red-600" />
                    ) : (
                      <FileImage className="w-10 h-10 text-blue-600" />
                    )}
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  {isDragActive 
                    ? `${translationMode === 'pdf' ? 'PDF' : 'Görsel'} Dosyasını Bırakın` 
                    : `${translationMode === 'pdf' ? 'PDF' : 'Görsel'} Seçin veya Sürükleyin`
                  }
                </h3>
                <p className="text-slate-500 mb-6">
                  {translationMode === 'pdf' 
                    ? 'Sadece PDF belgeleri desteklenmektedir'
                    : 'JPG, PNG, GIF ve diğer görsel formatları desteklenmektedir'
                  }
                </p>
                
                <div className="flex justify-center">
                  <button className={`${translationMode === 'pdf' ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'} text-white px-8 py-3 rounded-lg transition-colors font-medium flex items-center space-x-2`}>
                    <Upload className="w-5 h-5" />
                    <span>{translationMode === 'pdf' ? 'PDF Seç' : 'Görsel Seç'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Mode-specific features */}
            <div className="mt-12 grid md:grid-cols-2 gap-6">
              {translationMode === 'pdf' ? (
                <>
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                      <FileText className="w-6 h-6 text-red-600" />
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">Metin Tabanlı PDF</h3>
                    <p className="text-slate-600 text-sm">PDF'deki metinleri doğrudan algılayıp çeviriyor, sayfa düzenini koruyor.</p>
                  </div>
                  
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                      <Check className="w-6 h-6 text-emerald-600" />
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">Format Korunması</h3>
                    <p className="text-slate-600 text-sm">Orijinal PDF formatı, yazı tipleri ve düzeni aynen korunur.</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                      <Image className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">OCR Teknolojisi</h3>
                    <p className="text-slate-600 text-sm">Görseldeki yazıları yüksek doğrulukla okuyup metin haline getiriyor.</p>
                  </div>
                  
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                      <Languages className="w-6 h-6 text-indigo-600" />
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">Tasarım Uyumlu</h3>
                    <p className="text-slate-600 text-sm">Çevrilen metni orijinal tasarıma uygun şekilde yerleştiriyor.</p>
                  </div>
                </>
              )}
            </div>
          </div>
        ) : !isProcessing && processStep < processSteps.length ? (
          /* Configuration Section */
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              {/* File Preview */}
              <div className="p-6 border-b border-slate-200">
                <h2 className="text-xl font-semibold text-slate-900 mb-4">Yüklenen Dosya</h2>
                <div className="flex items-center space-x-4 p-4 bg-slate-50 rounded-lg">
                  <div className={`w-12 h-12 ${translationMode === 'pdf' ? 'bg-red-100' : 'bg-blue-100'} rounded-lg flex items-center justify-center flex-shrink-0`}>
                    {translationMode === 'pdf' ? (
                      <FileText className="w-6 h-6 text-red-600" />
                    ) : (
                      <FileImage className="w-6 h-6 text-blue-600" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-slate-900">{uploadedFile.file.name}</p>
                    <p className="text-sm text-slate-500">
                      {(uploadedFile.file.size / 1024 / 1024).toFixed(2)} MB • {translationMode?.toUpperCase()}
                    </p>
                  </div>
                  <button
                    onClick={() => setUploadedFile(null)}
                    className="text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    <span className="sr-only">Dosyayı kaldır</span>
                    ✕
                  </button>
                </div>
              </div>

              {/* Language Selection */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Dil Ayarları</h3>
                
                {/* Source Language */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Kaynak Dil
                  </label>
                  <select
                    value={sourceLanguage}
                    onChange={(e) => setSourceLanguage(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                  >
                    {languages.map(lang => (
                      <option key={lang.code} value={lang.code}>
                        {lang.flag} {lang.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Target Languages */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-700 mb-3">
                    Hedef Diller (Birden fazla seçebilirsiniz)
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {languages.filter(lang => lang.code !== 'auto' && lang.code !== sourceLanguage).map(lang => (
                      <button
                        key={lang.code}
                        onClick={() => handleTargetLanguageToggle(lang.code)}
                        className={`
                          p-3 rounded-lg border-2 transition-all text-left
                          ${targetLanguages.includes(lang.code)
                            ? 'border-blue-500 bg-blue-50 text-blue-900'
                            : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                          }
                        `}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">
                            {lang.flag} {lang.name}
                          </span>
                          {targetLanguages.includes(lang.code) && (
                            <Check className="w-4 h-4 text-blue-600" />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                  <button
                    onClick={() => setUploadedFile(null)}
                    className="px-6 py-3 text-slate-600 hover:text-slate-800 transition-colors font-medium"
                  >
                    Yeni Dosya Yükle
                  </button>
                  
                  <button
                    onClick={startTranslation}
                    disabled={targetLanguages.length === 0}
                    className={`${translationMode === 'pdf' ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'} text-white px-8 py-3 rounded-lg transition-colors font-medium flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    <Languages className="w-5 h-5" />
                    <span>Çeviriyi Başlat</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Processing/Result Section */
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-6">
                {isProcessing ? (
                  <div className="text-center py-8">
                    <h2 className="text-2xl font-bold text-slate-900 mb-8">
                      {translationMode === 'pdf' ? 'PDF Çevirisi İşleniyor' : 'Görsel Çevirisi İşleniyor'}
                    </h2>
                    
                    {/* Progress Steps */}
                    <div className="space-y-6 max-w-md mx-auto">
                      {processSteps.map((step, index) => {
                        const Icon = step.icon;
                        const isActive = index === processStep;
                        const isCompleted = index < processStep;
                        
                        return (
                          <div key={step.id} className="flex items-center space-x-4">
                            <div className={`
                              w-12 h-12 rounded-full flex items-center justify-center transition-all
                              ${isActive ? `${translationMode === 'pdf' ? 'bg-red-600' : 'bg-blue-600'} text-white animate-pulse` :
                                isCompleted ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-400'}
                            `}>
                              {isCompleted ? (
                                <Check className="w-6 h-6" />
                              ) : (
                                <Icon className={`w-6 h-6 ${isActive ? 'animate-spin' : ''}`} />
                              )}
                            </div>
                            <div className="flex-1 text-left">
                              <p className={`font-medium ${isActive ? `${translationMode === 'pdf' ? 'text-red-600' : 'text-blue-600'}` : isCompleted ? 'text-emerald-600' : 'text-slate-400'}`}>
                                {step.name}
                              </p>
                              {isActive && (
                                <p className="text-sm text-slate-500">İşleniyor...</p>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Check className="w-8 h-8 text-emerald-600" />
                    </div>
                    
                    <h2 className="text-2xl font-bold text-slate-900 mb-4">
                      {translationMode === 'pdf' ? 'PDF Çevirisi Tamamlandı!' : 'Görsel Çevirisi Tamamlandı!'}
                    </h2>
                    <p className="text-slate-600 mb-8">
                      {translationMode === 'pdf' ? 'PDF dosyanız' : 'Görsel dosyanız'} {targetLanguages.length} dile başarıyla çevrildi.
                    </p>

                    {/* Download Links */}
                    <div className="space-y-3 max-w-md mx-auto mb-8">
                      {targetLanguages.map(langCode => {
                        const lang = languages.find(l => l.code === langCode);
                        return (
                          <button
                            key={langCode}
                            className="w-full flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors text-left"
                          >
                            <div className="flex items-center space-x-3">
                              <Download className="w-5 h-5 text-slate-600" />
                              <span className="font-medium text-slate-900">
                                {lang?.flag} {lang?.name} Çevirisi
                              </span>
                            </div>
                            <ArrowRight className="w-4 h-4 text-slate-400" />
                          </button>
                        );
                      })}
                    </div>

                    <button
                      onClick={resetApp}
                      className={`${translationMode === 'pdf' ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'} text-white px-8 py-3 rounded-lg transition-colors font-medium`}
                    >
                      Yeni Çeviri Yap
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;